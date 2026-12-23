window.ATLAS = {
  countries: [],
  add(country) { this.countries.push(country); },

  levels: [
    { n: 1, title: 'One main ruler', blurb: 'One outside power did most of the ruling. Learn the basic pattern: arrival, control, resistance, independence.' },
    { n: 2, title: 'Power changes hands', blurb: 'Two or more empires ruled one after another. Watch what each new ruler kept, and what it changed.' },
    { n: 3, title: 'Contested and divided', blurb: 'Several powers at once, borders drawn through communities, or a former colony that became a colonizer.' }
  ],

  powers: {
    britain:     { name: 'Britain', color: '#b5544a' },
    france:      { name: 'France', color: '#4f6f9f' },
    spain:       { name: 'Spain', color: '#d9a13b' },
    portugal:    { name: 'Portugal', color: '#5f8a56' },
    netherlands: { name: 'Netherlands', color: '#d9773c' },
    germany:     { name: 'Germany', color: '#5b5a5e' },
    italy:       { name: 'Italy', color: '#93a84a' },
    belgium:     { name: 'Belgium / Leopold II', color: '#8a6a2f' },
    japan:       { name: 'Japan', color: '#c98a96' },
    ottoman:     { name: 'Ottoman Empire', color: '#3f8580' },
    russia:      { name: 'Russia / USSR', color: '#7a5a86' },
    usa:         { name: 'United States', color: '#6fa3b8' },
    southafrica: { name: 'South Africa', color: '#a58d6c' },
    australia:   { name: 'Australia', color: '#a8733f' },
    qing:        { name: 'Qing China', color: '#c4b04a' }
  },

  glossary: {
    'annexation': 'When a state declares that a territory now belongs to it, usually without the consent of the people who live there.',
    'apartheid': 'South Africa\'s system of legal racial segregation and white-minority rule, in force from 1948 to the early 1990s.',
    'assimilation': 'A policy of pushing colonized people to adopt the language, religion, and customs of the colonizer, often by suppressing their own.',
    'Berlin Conference': 'A meeting of mostly European powers in 1884–85 that set rules for claiming African territory. No African rulers took part.',
    'chartered company': 'A private company given government-like powers by a monarch or state, such as the right to trade, tax, make treaties, or raise an army.',
    'colony': 'A territory ruled by an outside power, which controls its government and usually its economy.',
    'Columbian Exchange': 'The movement of plants, animals, people, and diseases between the Americas and the rest of the world after 1492.',
    'creole language': 'A full language that grew out of contact between several languages, often on plantations or in ports.',
    'decolonization': 'The process by which colonies became independent. It was sometimes negotiated and sometimes won through war.',
    'direct rule': 'Governing through officials sent by the colonizer, replacing local rulers.',
    'dominion': 'A largely self-governing country within the British Empire, such as Canada or Australia in the early 1900s.',
    'encomienda': 'A Spanish system that gave colonists the right to demand labor and tribute from Indigenous communities.',
    'forced labor': 'Work that people are made to do under threat of punishment. Many colonies used it long after slavery was abolished.',
    'genocide': 'Acts intended to destroy a national, ethnic, racial, or religious group, in whole or in part.',
    'indirect rule': 'Governing through existing or appointed local leaders, who answered to the colonizer.',
    'mandate': 'A territory taken from Germany or the Ottoman Empire after World War I and given to another power to run on behalf of the League of Nations.',
    'Maroons': 'People who escaped slavery and formed their own free communities, often in mountains or forests.',
    'mission': 'A religious settlement set up to convert local people. Missions often ran schools and also supported colonial control.',
    'partition': 'Dividing one territory into separate parts, each with its own government.',
    'penal colony': 'A settlement used to exile and punish prisoners far from home.',
    'plantation': 'A large farm growing one crop for export, such as sugar or rubber, usually with enslaved or poorly paid workers.',
    'princely state': 'A state in British India with its own ruler, who accepted British control over defense and foreign affairs.',
    'protectorate': 'A territory that keeps its own ruler on paper while an outside power controls its key decisions.',
    'settler colony': 'A colony where large numbers of outsiders came to stay, taking land from the people already there.',
    'terra nullius': 'Latin for "land belonging to no one". A legal idea used to claim land by ignoring the people who already lived on it.',
    'transatlantic slave trade': 'The forced shipment of about 12.5 million Africans toward the Americas between the 1500s and 1800s. Nearly 2 million died at sea.',
    'trust territory': 'A territory supervised by the United Nations after World War II, run by another country that was meant to prepare it for self-government.',
    'viceroyalty': 'A large province of the Spanish Empire, run by a viceroy who stood in for the king.'
  }
};
