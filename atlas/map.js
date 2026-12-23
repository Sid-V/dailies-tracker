window.AtlasMap = (() => {
  const PAPER = '#efe4c8';
  const LEVEL_COLORS = { 1: '#93a878', 2: '#d3a24c', 3: '#b8644e' };
  // Alaska and the Aleutians stretch the bounds across the Pacific, so zoom to the largest landmass only.
  const ZOOM_TO_MAINLAND = new Set(['united-states']);
  const SMALL_COUNTRY_PX = 11;
  const PRESENT = 2100;

  const svg = d3.select('#map');
  const frame = document.getElementById('map-frame');
  const tip = document.getElementById('tip');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const byShape = new Map();
  ATLAS.countries.forEach(c => c.ids.forEach(id => byShape.set(id, c)));

  const world = topojson.feature(WORLD_TOPO, WORLD_TOPO.objects.countries);
  world.features = world.features.filter(f => f.properties.name !== 'Antarctica');
  const land = topojson.merge(WORLD_TOPO,
    WORLD_TOPO.objects.countries.geometries.filter(g => g.properties.name !== 'Antarctica'));
  const shapeKey = f => (byShape.has(f.id) ? f.id : f.properties.name);
  const collections = new Map(ATLAS.countries.map(c => [
    c.id,
    { type: 'FeatureCollection', features: world.features.filter(f => byShape.get(shapeKey(f)) === c) }
  ]));

  const projection = d3.geoEqualEarth().rotate([-11, 0]);
  const path = d3.geoPath(projection);
  let width = 0, height = 0, scale = 1;
  let mode = 'lessons', year = 1900, selected = null, done = new Set();

  const defs = svg.append('defs');
  const root = svg.append('g');
  const layer = name => root.append('g').attr('class', name);
  const graticule = layer('graticule').append('path');
  const shore = layer('shore').selectAll('path').data([3, 2, 1]).join('path').attr('class', d => `shore-${d}`);
  const countriesLayer = layer('countries');
  const markersLayer = layer('markers');
  const checksLayer = layer('checks');

  const shapes = countriesLayer.selectAll('path').data(world.features).join('path')
    .classed('has-lesson', f => byShape.has(shapeKey(f)));
  const interactive = shapes.filter(f => byShape.has(shapeKey(f)));

  function periodsAt(country, y, shape) {
    return country.periods.filter(p =>
      p.f <= y && y < p.t && (!shape || !p.on || p.on.includes(shape)));
  }

  function describe(country, y, shape) {
    const active = periodsAt(country, y, shape);
    if (active.length) {
      return active.map(p => (p.p ? `${ATLAS.powers[p.p].name}: ${p.label}` : p.label)).join('; ');
    }
    if (y < Math.min(...country.periods.map(p => p.f))) return 'Before colonial rule';
    if (y >= Math.max(...country.periods.map(p => p.t))) return 'After colonial rule';
    return 'Not under outside rule';
  }

  // Full control paints solid. Shared control paints stripes. Partial control paints stripes over bare paper.
  function fillFor(country, shape) {
    if (mode === 'lessons') return LEVEL_COLORS[country.level];
    const active = periodsAt(country, year, shape).filter(p => p.p);
    if (!active.length) return PAPER;
    const full = active.filter(p => !p.partial);
    const colors = [...new Set((full.length ? full : active).map(p => ATLAS.powers[p.p].color))];
    if (full.length && colors.length === 1) return colors[0];
    return stripes(full.length ? colors : colors.flatMap(c => [c, PAPER]));
  }

  function stripes(colors) {
    const id = 'stripe-' + colors.map(c => c.slice(1)).join('-');
    if (defs.select('#' + id).empty()) {
      const band = 4;
      const pattern = defs.append('pattern').attr('id', id).attr('class', 'stripe')
        .attr('patternUnits', 'userSpaceOnUse')
        .attr('width', band * colors.length).attr('height', band)
        .attr('patternTransform', `rotate(45) scale(${1 / scale})`);
      colors.forEach((c, i) => pattern.append('rect')
        .attr('x', i * band).attr('width', band + 0.2).attr('height', band).attr('fill', c));
    }
    return `url(#${id})`;
  }

  function paint() {
    interactive
      .attr('fill', f => fillFor(byShape.get(shapeKey(f)), shapeKey(f)))
      .classed('selected', f => byShape.get(shapeKey(f)).id === selected);
    interactive.filter('.selected').raise();
    markersLayer.selectAll('circle')
      .attr('fill', c => fillFor(c, c.ids[0]))
      .classed('selected', c => c.id === selected);
    checksLayer.selectAll('text').attr('display', c => (mode === 'lessons' && done.has(c.id) ? null : 'none'));
  }

  function boundsOf(id) {
    let geo = collections.get(id);
    if (ZOOM_TO_MAINLAND.has(id)) {
      const polygons = geo.features.flatMap(f => f.geometry.coordinates.map(c => ({ type: 'Polygon', coordinates: c })));
      geo = polygons.reduce((a, b) => (path.area(a) > path.area(b) ? a : b));
    }
    return path.bounds(geo);
  }

  function layout() {
    const box = frame.getBoundingClientRect();
    if (!box.width || !box.height) return;
    width = box.width;
    height = box.height;
    svg.attr('viewBox', `0 0 ${width} ${height}`);
    projection.fitExtent([[10, 10], [width - 10, height - 10]], world);
    graticule.attr('d', path(d3.geoGraticule10()));
    shore.attr('d', path(land));
    shapes.attr('d', path);

    const centers = new Map(ATLAS.countries.map(c => {
      const [[x0, y0], [x1, y1]] = boundsOf(c.id);
      return [c.id, { x: (x0 + x1) / 2, y: (y0 + y1) / 2, size: Math.max(x1 - x0, y1 - y0) }];
    }));
    const small = ATLAS.countries.filter(c => centers.get(c.id).size < SMALL_COUNTRY_PX);
    markersLayer.selectAll('circle').data(small, c => c.id).join('circle')
      .attr('cx', c => centers.get(c.id).x).attr('cy', c => centers.get(c.id).y)
      .call(bindPointer, c => c, c => c.ids[0]);
    checksLayer.selectAll('text').data(ATLAS.countries, c => c.id).join('text')
      .text('✓').attr('x', c => centers.get(c.id).x).attr('y', c => centers.get(c.id).y);

    zoom.extent([[0, 0], [width, height]]).translateExtent([[-60, -60], [width + 60, height + 60]]);
    rescale();
    paint();
    if (selected) focus(selected, false); else reset(false);
  }

  function rescale() {
    markersLayer.selectAll('circle').attr('r', 6 / scale);
    checksLayer.selectAll('text').attr('font-size', 15 / scale).attr('stroke-width', 3 / scale);
    defs.selectAll('.stripe').attr('patternTransform', `rotate(45) scale(${1 / scale})`);
  }

  const zoom = d3.zoom().scaleExtent([1, 14]).on('zoom', ({ transform }) => {
    root.attr('transform', transform);
    if (transform.k !== scale) {
      scale = transform.k;
      rescale();
    }
    hideTip();
  });
  svg.call(zoom).on('dblclick.zoom', null);

  const move = animate => (animate && !reducedMotion.matches ? svg.transition().duration(800) : svg.interrupt());

  function focus(id, animate = true) {
    const [[x0, y0], [x1, y1]] = boundsOf(id);
    const k = Math.max(1, Math.min(6, 0.4 / Math.max((x1 - x0) / width, (y1 - y0) / height)));
    move(animate).call(zoom.transform, d3.zoomIdentity
      .translate(width / 2, height / 2).scale(k).translate(-(x0 + x1) / 2, -(y0 + y1) / 2));
  }

  function reset(animate = true) {
    move(animate).call(zoom.transform, d3.zoomIdentity);
  }

  function hideTip() { tip.hidden = true; }

  function showTip(event, title, detail) {
    tip.replaceChildren(Object.assign(document.createElement('strong'), { textContent: title }), detail);
    tip.hidden = false;
    const [x, y] = d3.pointer(event, frame);
    tip.style.left = `${Math.max(8, Math.min(x + 14, width - tip.offsetWidth - 8))}px`;
    tip.style.top = `${y + 18 + tip.offsetHeight > height ? y - tip.offsetHeight - 10 : y + 18}px`;
  }

  function bindPointer(selection, countryOf, shapeOf) {
    selection
      .on('pointermove', (event, d) => {
        if (event.pointerType === 'touch') return;
        const c = countryOf(d);
        showTip(event, c.name, mode === 'years'
          ? `${year}. ${describe(c, year, shapeOf(d))}`
          : `Level ${c.level}${done.has(c.id) ? ', completed' : ''}`);
      })
      .on('pointerleave', hideTip)
      .on('click', (_, d) => { hideTip(); location.hash = `#/${countryOf(d).id}`; });
  }

  bindPointer(interactive, f => byShape.get(shapeKey(f)), shapeKey);
  shapes.filter(f => !byShape.has(shapeKey(f)))
    .on('pointermove', (event, f) => {
      if (event.pointerType !== 'touch') showTip(event, f.properties.name, 'No lesson yet');
    })
    .on('pointerleave', hideTip);

  document.getElementById('zoom-in').addEventListener('click', () => move(true).call(zoom.scaleBy, 1.7));
  document.getElementById('zoom-out').addEventListener('click', () => move(true).call(zoom.scaleBy, 1 / 1.7));
  document.getElementById('zoom-reset').addEventListener('click', () => reset());
  new ResizeObserver(layout).observe(frame);

  return {
    LEVEL_COLORS, PAPER, PRESENT, periodsAt, describe, focus, reset,
    select(id) { selected = id; paint(); if (id && width) focus(id); },
    setMode(m) { mode = m; paint(); },
    setYear(y) { year = y; paint(); },
    setDone(ids) { done = new Set(ids); paint(); }
  };
})();
