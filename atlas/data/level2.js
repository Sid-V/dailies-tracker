ATLAS.add({
  id: 'jamaica', name: 'Jamaica', ids: ['388'], level: 2, region: 'Caribbean',
  tagline: 'Spain took it, England seized it, and enslaved Africans changed it forever.',
  notice: 'One clear handover. Compare how much each empire wanted the island, and why.',
  before: 'The Taíno people farmed cassava and fished here for centuries. They called the island Xaymaca, often translated as "land of wood and water".',
  arrival: 'Columbus landed in 1494 and Spanish settlement began in 1509. Finding little gold, Spain treated Jamaica as a supply stop. English forces failed to take Hispaniola in 1655, so they attacked lightly defended Jamaica instead.',
  periods: [
    { f: 1509, t: 1655, p: 'spain', label: 'Spanish Jamaica', n: 'A minor outpost. Disease and forced labor devastate the Taíno.' },
    { f: 1655, t: 1962, p: 'britain', label: 'English, then British, colony', n: 'Spain formally gives up the island in 1670. It becomes a leading sugar producer.' }
  ],
  rule: 'Under Britain, Jamaica became a machine for growing sugar. Around a million enslaved Africans were landed there through the [[transatlantic slave trade]]. Conditions on each [[plantation]] were so deadly that owners kept buying more people. After slavery ended in the 1830s, a small elite still held most land and power.',
  resistance: 'The [[Maroons]] fought Britain to a standstill and signed treaties in 1739 and 1740. Tacky\'s War shook the island in 1760. In 1831 Samuel Sharpe led a strike that became a mass uprising and sped up the end of slavery.',
  independence: 'Labor protests in 1938 gave rise to unions and political parties. After a short-lived West Indies Federation, Jamaica became independent on 6 August 1962.',
  legacy: 'Britain paid about £20 million to slave owners across the empire and nothing to the people they had enslaved. Calls for reparations are strong, and so is debate about replacing the British monarch as head of state.',
  culture: [
    { name: 'Jamaican Patois', text: 'This [[creole language]] joins mostly English words with West African grammar, sounds, and vocabulary. It has carried Jamaican music around the world.' },
    { name: 'Jerk cooking', text: 'Maroons in the mountains are credited with combining Taíno smoking methods, African seasoning, and local allspice and peppers.' },
    { name: 'Reggae and Rastafari', text: 'Rastafari began in the 1930s as a rejection of colonial rule and looked to Africa. Its message shaped reggae in the late 1960s.' }
  ],
  trivia: [
    { q: 'Which of these English words comes from the Caribbean\'s Indigenous Taíno people?', o: ['Hurricane', 'Tornado', 'Volcano', 'Avalanche'], why: 'It came through Spanish. Hammock and barbecue are also linked to Taíno.' },
    { q: 'Which Jamaican port, called the "wickedest city on Earth", partly sank in 1692?', o: ['Port Royal', 'Montego Bay', 'Nassau', 'Tortuga'], why: 'An earthquake dropped much of this pirate haven into the sea.' }
  ],
  quiz: [
    { q: 'Why did England take Jamaica in 1655?', o: ['It had failed to take Hispaniola', 'Spain sold it', 'It had found gold there', 'The Taíno invited it'], why: 'Jamaica was the weakly defended second choice.' },
    { q: 'Who were the Maroons?', o: ['Free communities of people who escaped slavery', 'English pirates', 'Spanish priests', 'Sugar merchants'], why: 'Their skill in mountain warfare forced Britain to sign treaties.' },
    { q: 'Who received compensation when slavery was abolished?', o: ['Slave owners', 'Freed people', 'The Maroons', 'No one'], why: 'The government borrowed heavily to pay owners. The last of that debt was cleared only in 2015.' }
  ],
  sources: [
    { t: 'History of Jamaica, Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_Jamaica' },
    { t: 'SlaveVoyages database', u: 'https://www.slavevoyages.org/' },
    { t: 'Vincent Brown, Tacky\'s Revolt (2020)' }
  ]
});

ATLAS.add({
  id: 'algeria', name: 'Algeria', ids: ['012'], level: 2, region: 'Africa',
  tagline: 'From distant Ottoman oversight to being declared part of France itself.',
  notice: 'Compare two very different kinds of outside rule over the same land.',
  before: 'Amazigh (Berber) peoples have lived here since ancient times. Arab armies brought Islam in the 600s and 700s, and several powerful North African dynasties followed.',
  arrival: 'In the early 1500s Algiers asked the Ottoman corsair brothers known as Barbarossa for help against Spain, and soon joined the Ottoman Empire. In 1830 France invaded. Its excuse was a quarrel over debts in which the ruler had struck the French consul with a fly whisk.',
  periods: [
    { f: 1519, t: 1830, p: 'ottoman', partial: true, label: 'Ottoman Regency of Algiers', n: 'Loyal to the sultan on paper, but largely self-governing.' },
    { f: 1830, t: 1848, p: 'france', partial: true, label: 'French conquest', n: 'A brutal war spreads out from Algiers.' },
    { f: 1848, t: 1962, p: 'france', label: 'French Algeria', n: 'The north is declared a legal part of France.' }
  ],
  rule: 'Algeria became a [[settler colony]]. About a million Europeans, called pieds-noirs, lived there by the 1950s and held the best farmland. Most Muslim Algerians were French subjects but not full citizens, and a separate legal code punished them for minor acts such as traveling without permission.',
  resistance: 'Emir Abdelkader fought France until 1847 and built his own state as he did so. In May 1945 French forces and settlers killed thousands of Algerians around Sétif and Guelma after a protest turned violent.',
  independence: 'The National Liberation Front (FLN) launched its war on 1 November 1954. France used mass torture and moved about two million villagers into camps. The FLN also used bombings against civilians. Algeria became independent on 5 July 1962. Estimates of Algerian deaths range from about 300,000 to 1.5 million.',
  legacy: 'Nearly all the settlers left for France in 1962. The war brought down a French government, and its memory still strains relations. Arabic and Tamazight are official languages, while French is still common in business and universities.',
  culture: [
    { name: 'Raï', text: 'In 1920s Oran, a port full of Arab, Spanish, French, and Jewish influences, singers created raï. It became the voice of rebellious youth.' },
    { name: 'Writing in French', text: 'The novelist Kateb Yacine called French the "spoils of war". He and others, such as Assia Djebar, used the colonizer\'s language to tell Algerian stories.' }
  ],
  trivia: [
    { q: 'Which soft drink was launched as a business in French Algeria?', o: ['Orangina', 'Fanta', 'Schweppes', 'Perrier'], why: 'Léon Beton of Boufarik bought the formula from a Spanish pharmacist in 1935.' },
    { q: 'What object features in the insult France used as its excuse to invade?', o: ['A fly whisk', 'A glove', 'A teapot', 'A sword'], why: 'The ruler of Algiers struck the French consul with it in 1827 during an argument over unpaid debts.' }
  ],
  quiz: [
    { q: 'How did Ottoman rule in Algiers work in practice?', o: ['Local rulers had wide freedom', 'The sultan lived there', 'Settlers owned the farms', 'It was run by a company'], why: 'Ties to Istanbul were real but loose.' },
    { q: 'What made Algeria different from most French colonies?', o: ['It was legally treated as part of France', 'It had no settlers', 'It was a mandate', 'It was never conquered'], why: 'That status made many in France refuse to accept independence.' },
    { q: 'What was the FLN?', o: ['The movement that led the independence war', 'A settler militia', 'A French bank', 'An Ottoman navy'], why: 'It began its armed struggle on 1 November 1954.' }
  ],
  sources: [
    { t: 'French Algeria, Wikipedia', u: 'https://en.wikipedia.org/wiki/French_Algeria' },
    { t: 'Alistair Horne, A Savage War of Peace (1977)' }
  ]
});

ATLAS.add({
  id: 'canada', name: 'Canada', ids: ['124'], level: 2, region: 'North America',
  tagline: 'Two empires fought over the fur trade. Indigenous nations held the balance.',
  notice: 'The French loss was a handover between Europeans. First Nations had not given up their land.',
  before: 'Hundreds of First Nations, along with Inuit in the Arctic, lived across the land. The Haudenosaunee Confederacy had a sophisticated political system, and trade networks crossed the continent. Norse sailors stayed briefly in Newfoundland around the year 1000.',
  arrival: 'Jacques Cartier claimed the Gulf of St. Lawrence for France in 1534. Samuel de Champlain founded Quebec in 1608. England backed the Hudson\'s Bay Company, a [[chartered company]], in 1670 and claimed a huge northern territory for it.',
  periods: [
    { f: 1608, t: 1763, p: 'france', partial: true, label: 'New France', n: 'French settlement along the St. Lawrence and fur-trade alliances inland.' },
    { f: 1670, t: 1763, p: 'britain', partial: true, label: 'British rivals', n: 'Hudson Bay, Newfoundland, and Nova Scotia come under British claims.' },
    { f: 1763, t: 1867, p: 'britain', label: 'British North America', n: 'France gives up Canada after the Seven Years\' War.' }
  ],
  rule: 'New France had few settlers and relied on Indigenous partners for furs. Britain won Quebec in 1759 and gained the colony in 1763. To keep the peace, it let French Canadians keep their Catholic religion and civil law. As more settlers arrived, treaties and pressure pushed First Nations onto small reserves.',
  resistance: 'In 1763 the Odawa leader Pontiac led a wide alliance against British forts. The Métis, a people with Indigenous and European roots, resisted Canadian expansion under Louis Riel in 1869–70 and 1885.',
  independence: 'Three colonies joined to form the [[dominion]] of Canada on 1 July 1867. Legal independence grew in stages, with the Statute of Westminster in 1931 and full control of the constitution in 1982.',
  legacy: 'About 150,000 Indigenous children were placed in residential schools meant to erase their cultures. The last one closed in 1997. A national commission called this cultural [[genocide]] in 2015. Quebec\'s French identity also remains a central part of politics.',
  culture: [
    { name: 'Michif', text: 'The Métis created a remarkable mixed language, with mostly Cree verbs and French nouns.' },
    { name: 'Métis fiddle and jig', text: 'Scottish and French tunes met First Nations rhythm and footwork, producing music such as the Red River Jig.' }
  ],
  trivia: [
    { q: 'The name "Canada" comes from an Iroquoian word meaning what?', o: ['Village', 'Snow', 'Great river', 'Friend'], why: 'Cartier heard kanata used for a settlement and applied it to the region.' },
    { q: 'European demand for hats made from which animal drove the early fur trade?', o: ['Beaver', 'Moose', 'Polar bear', 'Wolf'], why: 'Beaver underfur made excellent felt for fashionable hats.' }
  ],
  quiz: [
    { q: 'Which treaty year ended French rule in Canada?', o: ['1763', '1608', '1867', '1931'], why: 'The Treaty of Paris closed the Seven Years\' War.' },
    { q: 'How did Britain try to keep French Canadians loyal?', o: ['By letting them keep their religion and civil law', 'By sending them to France', 'By banning Catholicism', 'By giving them gold'], why: 'The Quebec Act of 1774 made this official.' },
    { q: 'What was the purpose of residential schools?', o: ['To force Indigenous children to assimilate', 'To train fur traders', 'To teach Cree', 'To house settlers'], why: 'Children were taken from their families and punished for speaking their languages.' }
  ],
  sources: [
    { t: 'New France, Wikipedia', u: 'https://en.wikipedia.org/wiki/New_France' },
    { t: 'Canadian Indian residential school system, Wikipedia', u: 'https://en.wikipedia.org/wiki/Canadian_Indian_residential_school_system' },
    { t: 'Olive Patricia Dickason, Canada\'s First Nations (1992)' }
  ]
});

ATLAS.add({
  id: 'sri-lanka', name: 'Sri Lanka', ids: ['144'], level: 2, region: 'Asia',
  tagline: 'Three European empires in a row, each chasing cinnamon or tea.',
  notice: 'The highland Kingdom of Kandy kept its independence through the first two empires.',
  before: 'The island had ancient Buddhist kingdoms with huge irrigation works, and a Tamil kingdom at Jaffna in the north. Its cinnamon was traded across the Indian Ocean.',
  arrival: 'The Portuguese arrived in 1505 and gradually turned trade into control of the coast. In 1638 the king of Kandy allied with the Dutch to drive them out, only to find that the Dutch meant to stay.',
  periods: [
    { f: 1505, t: 1658, p: 'portugal', partial: true, label: 'Portuguese coast', n: 'Portugal gains the lowlands and Jaffna, but not Kandy.' },
    { f: 1640, t: 1796, p: 'netherlands', partial: true, label: 'Dutch East India Company', n: 'The Dutch take over the forts and the cinnamon trade.' },
    { f: 1796, t: 1815, p: 'britain', partial: true, label: 'British coast', n: 'Britain seizes Dutch areas during its wars with France.' },
    { f: 1815, t: 1948, p: 'britain', label: 'British Ceylon', n: 'The fall of Kandy puts the whole island under one foreign ruler for the first time.' }
  ],
  rule: 'Portugal spread Catholicism and the Dutch introduced their own legal code, which still influences Sri Lankan law. Britain cleared highland forest for coffee. When a fungus destroyed the coffee, planters switched to tea and brought in Tamil laborers from southern India, who lived in poor conditions.',
  resistance: 'Kandy beat back several invasions. After Britain took it in 1815 with the help of discontented nobles, a major uprising broke out in 1817–18. British troops crushed it by burning villages and crops.',
  independence: 'Educated elites pressed for reform, and all adults gained the vote in 1931, earlier than in most of the world. Ceylon became independent peacefully on 4 February 1948 and took the name Sri Lanka in 1972.',
  legacy: 'Soon after independence, most Tamil plantation workers were denied citizenship. Tension over language and power between the Sinhalese majority and Tamils led to a civil war from 1983 to 2009.',
  culture: [
    { name: 'Lamprais', text: 'The Dutch Burghers, a community of mixed European and local descent, bake rice, curries, and meatballs together in a banana leaf.' },
    { name: 'Baila', text: 'This party music blends Portuguese songs with the rhythms of Africans whom the Europeans brought to the island.' }
  ],
  trivia: [
    { q: 'Common Sri Lankan surnames such as Perera and de Silva come from which language?', o: ['Portuguese', 'Dutch', 'English', 'Tamil'], why: 'Many families took Portuguese names in the 1500s and 1600s.' },
    { q: 'What disaster turned Ceylon from a coffee island into a tea island?', o: ['A leaf fungus', 'A tsunami', 'A trade ban', 'A plague of locusts'], why: 'Coffee rust spread from 1869 and wiped out the plantations.' }
  ],
  quiz: [
    { q: 'What was the order of European rulers?', o: ['Portuguese, Dutch, British', 'Dutch, British, Portuguese', 'British, Dutch, French', 'Portuguese, British, Dutch'], why: 'Each took over the coastal forts of the one before.' },
    { q: 'What was special about Kandy?', o: ['It stayed independent until 1815', 'It was a Dutch port', 'It invited Portugal to rule', 'It was founded by Britain'], why: 'Mountains, forest, and clever diplomacy protected it.' },
    { q: 'Who were most of the tea plantation workers?', o: ['Tamils from southern India', 'Dutch farmers', 'Convicts from Australia', 'Kandyan nobles'], why: 'Their descendants had to fight for citizenship after independence.' }
  ],
  sources: [
    { t: 'British Ceylon, Wikipedia', u: 'https://en.wikipedia.org/wiki/British_Ceylon' },
    { t: 'K. M. de Silva, A History of Sri Lanka (1981)' }
  ]
});

ATLAS.add({
  id: 'south-africa', name: 'South Africa', ids: ['710'], level: 2, region: 'Africa',
  tagline: 'Dutch, then British, then Dutch, then British, then minority rule.',
  notice: 'Independence in 1910 did not free most people. Watch who holds power after each change.',
  before: 'San hunters and Khoekhoe herders had lived in the southwest for thousands of years. Farming peoples such as the ancestors of the Xhosa, Zulu, and Sotho had settled in the east and north.',
  arrival: 'In 1652 the Dutch East India Company, a [[chartered company]], set up a supply station at the Cape for ships going to Asia. Farmers called Boers spread inland. Britain took the Cape in 1795 to protect its route to India.',
  periods: [
    { f: 1652, t: 1795, p: 'netherlands', partial: true, label: 'Dutch Cape Colony', n: 'A supply station grows into a colony worked by enslaved people.' },
    { f: 1795, t: 1803, p: 'britain', partial: true, label: 'First British occupation', n: 'Britain seizes the Cape during its wars with France.' },
    { f: 1803, t: 1806, p: 'netherlands', partial: true, label: 'Dutch return', n: 'The Cape is handed back under a peace treaty.' },
    { f: 1806, t: 1902, p: 'britain', partial: true, label: 'British colonies', n: 'Britain expands while independent Boer republics and African kingdoms hold other areas.' },
    { f: 1902, t: 1910, p: 'britain', label: 'British control', n: 'Victory over the Boers brings the whole area under Britain.' },
    { f: 1910, t: 1994, p: null, label: 'White-minority rule', n: 'A self-governing state excludes the Black majority from power.' }
  ],
  rule: 'The Dutch brought enslaved people from Asia and other parts of Africa. When Britain ended slavery in the 1830s, thousands of Boers moved inland and founded their own republics. Diamonds in 1867 and gold in 1886 raised the stakes. Britain fought the Boers from 1899 to 1902 and held civilians in camps where tens of thousands, both white and Black, died.',
  resistance: 'The Xhosa fought nine frontier wars over a century. Zulu forces beat a British army at Isandlwana in 1879 before losing the war. The African National Congress was founded in 1912.',
  independence: 'Britain joined the colonies into a self-governing Union in 1910 and left power with the white minority. [[apartheid|Apartheid]] became law from 1948. After decades of protest, armed struggle, and sanctions, the first election open to all was held on 27 April 1994, and Nelson Mandela became president.',
  legacy: 'A 1913 law limited Black land ownership to about 7 percent of the country. Land and wealth are still sharply divided by race. South Africa now has 12 official languages, including sign language.',
  culture: [
    { name: 'Afrikaans', text: 'Dutch changed as settlers, Khoekhoe, and enslaved people from Asia and Africa all used it. The result is a separate language.' },
    { name: 'Cape Malay cooking', text: 'Enslaved people from Southeast Asia and India created dishes such as bobotie, a spiced meat bake with an egg topping.' },
    { name: 'Bunny chow', text: 'Indian workers and traders came to Durban under British rule. Their community began serving curry inside a hollowed-out loaf of bread.' }
  ],
  trivia: [
    { q: 'Some of the earliest texts in Afrikaans were written in which script?', o: ['Arabic', 'Cyrillic', 'Greek', 'Hebrew'], why: 'Cape Muslims, many descended from enslaved people, wrote religious texts in Afrikaans using Arabic letters.' },
    { q: 'What is bunny chow?', o: ['Curry in a hollow loaf', 'Rabbit stew', 'A rice cake', 'A chocolate dessert'], why: 'No rabbits are involved. It was invented by the Indian community in Durban.' }
  ],
  quiz: [
    { q: 'Why did the Dutch first settle at the Cape?', o: ['To supply ships sailing to Asia', 'To mine gold', 'To escape a flood', 'To grow sugar'], why: 'It was a halfway stop on the voyage to the East Indies.' },
    { q: 'What sharply raised British interest in the interior?', o: ['Diamonds and gold', 'Cinnamon', 'Rubber', 'Oil'], why: 'Diamonds were found in 1867 and major gold deposits in 1886.' },
    { q: 'Why is 1910 not a simple independence story?', o: ['Power passed only to a white minority', 'Britain kept direct rule', 'The Dutch returned', 'There was no government'], why: 'Most South Africans could not vote nationally until 1994.' }
  ],
  sources: [
    { t: 'History of South Africa, Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_South_Africa' },
    { t: 'Leonard Thompson, A History of South Africa (1990)' }
  ]
});

ATLAS.add({
  id: 'vietnam', name: 'Vietnam', ids: ['704'], level: 2, region: 'Asia',
  tagline: 'France, then Japan, then France again, and then a new war.',
  notice: 'For five years, two occupiers ruled at once. See how that opened a door.',
  before: 'Chinese dynasties ruled northern Vietnam for about a thousand years, until 939. Independent Vietnamese dynasties then expanded south. The Nguyễn dynasty united the country in 1802.',
  arrival: 'France attacked in 1858, saying it wanted to protect Catholic missionaries. It also wanted a route to trade with China. It took the south as a [[colony]] in 1862 and made the center and north [[protectorate|protectorates]] by 1884.',
  periods: [
    { f: 1862, t: 1884, p: 'france', partial: true, label: 'Colony in the south', n: 'France holds Cochinchina, the area around Saigon.' },
    { f: 1884, t: 1945, p: 'france', label: 'French Indochina', n: 'Vietnam is split into three parts and joined with Cambodia, and later Laos.' },
    { f: 1940, t: 1945, p: 'japan', label: 'Japanese occupation', n: 'Japan leaves French officials in place until it removes them in March 1945.' },
    { f: 1946, t: 1954, p: 'france', partial: true, label: 'France returns', n: 'War between France and the Việt Minh.' }
  ],
  rule: 'France taxed salt and alcohol and held state monopolies on both, along with opium. Rubber [[plantation]] workers died in large numbers. Rice was exported while peasants lost land. In 1944–45, wartime seizures by Japan and France, together with bad weather, caused a famine that killed somewhere between several hundred thousand and two million people.',
  resistance: 'Scholars and officials led the Cần Vương revolt in the 1880s. A mutiny at Yên Bái failed in 1930. The communist-led Việt Minh, formed by Hồ Chí Minh in 1941, fought both the Japanese and the French.',
  independence: 'Hồ Chí Minh declared independence on 2 September 1945, after Japan\'s surrender. France came back to fight and lost at Điện Biên Phủ in May 1954. The Geneva Accords divided the country for what was meant to be a short time.',
  legacy: 'Division led to the American war in Vietnam. The country was reunited under communist rule in 1975–76 at the cost of millions of lives across the region. French-era buildings, railways, and foods are still part of daily life.',
  culture: [
    { name: 'Bánh mì', text: 'France brought the baguette. In 1950s Saigon, vendors filled a lighter version with pickles, herbs, chili, and pork to make something entirely Vietnamese.' },
    { name: 'The Vietnamese alphabet', text: 'Portuguese and other Catholic missionaries wrote Vietnamese with Latin letters in the 1600s. Nationalists later used this script, quốc ngữ, to spread literacy and anti-colonial ideas.' },
    { name: 'Vietnamese coffee', text: 'The French planted coffee. Fresh milk was scarce, so people used sweet condensed milk.' }
  ],
  trivia: [
    { q: 'What do Hanoi cafés whip into "egg coffee"?', o: ['Egg yolk and condensed milk', 'Egg white and salt', 'Duck eggs and rum', 'Quail eggs and tea'], why: 'The best-known story credits a hotel bartender who used yolk in the 1940s when milk was scarce.' },
    { q: 'Which document did Hồ Chí Minh quote in 1945 when he declared independence?', o: ['The US Declaration of Independence', 'Magna Carta', 'The Treaty of Versailles', 'The Napoleonic Code'], why: 'He opened with "All men are created equal" and also quoted the French Declaration of the Rights of Man.' }
  ],
  quiz: [
    { q: 'What was unusual about the years 1940 to 1945?', o: ['Japan occupied Vietnam but left French officials in place', 'China ruled again', 'Vietnam was independent', 'The US governed Saigon'], why: 'Japan removed the French only in March 1945.' },
    { q: 'Which battle ended French rule?', o: ['Điện Biên Phủ', 'Yên Bái', 'Saigon', 'Huế'], why: 'The French surrender in May 1954 shocked the colonial world.' },
    { q: 'What did the 1954 Geneva Accords do?', o: ['Divided Vietnam temporarily', 'Gave Vietnam to Japan', 'Restored the emperor', 'Joined Vietnam to Laos'], why: 'Planned elections to reunite the country never took place.' }
  ],
  sources: [
    { t: 'French Indochina, Wikipedia', u: 'https://en.wikipedia.org/wiki/French_Indochina' },
    { t: 'Christopher Goscha, Vietnam: A New History (2016)' }
  ]
});

ATLAS.add({
  id: 'libya', name: 'Libya', ids: ['434'], level: 2, region: 'Africa',
  tagline: 'Ottoman province, Italian "Fourth Shore", then British and French administration.',
  notice: 'Three separate regions, three phases of rule, and a decision by the United Nations.',
  before: 'The region had three distinct parts: Tripolitania in the west, Cyrenaica in the east, and the Fezzan desert in the south. Amazigh and Arab communities lived from farming, herding, and trade across the Sahara.',
  arrival: 'The Ottomans took Tripoli in 1551. A local dynasty, the Karamanlis, ran it from 1711 to 1835 under loose Ottoman authority. Italy, late to the race for colonies, invaded in 1911.',
  periods: [
    { f: 1551, t: 1912, p: 'ottoman', label: 'Ottoman Tripolitania', n: 'Control is strongest on the coast and weakest in the desert.' },
    { f: 1911, t: 1931, p: 'italy', partial: true, label: 'Italian conquest', n: 'Italy holds the ports but faces twenty years of resistance.' },
    { f: 1931, t: 1943, p: 'italy', label: 'Italian Libya', n: 'The regions are joined as "Libya" in 1934 and settlers arrive.' },
    { f: 1943, t: 1951, p: 'britain', label: 'British administration', n: 'Britain runs Tripolitania and Cyrenaica after World War II battles.' },
    { f: 1943, t: 1951, p: 'france', label: 'French administration', n: 'France runs Fezzan.' }
  ],
  rule: 'Fascist Italy called Libya its "Fourth Shore" and gave Italian farmers land taken from Libyans. To break resistance in Cyrenaica, it forced about 100,000 people into desert camps between 1930 and 1933. Tens of thousands died. Many historians describe this as [[genocide]].',
  resistance: 'Omar al-Mukhtar, a teacher of the Quran and a leader in the Sanusi religious order, led mobile fighters for two decades. Italy captured and hanged him in September 1931, when he was in his seventies.',
  independence: 'After Italy\'s defeat, the great powers could not agree on Libya\'s future, so the question went to the United Nations. Libya became independent on 24 December 1951 under King Idris, the Sanusi leader.',
  legacy: 'Libya began independence with very few university graduates. Oil was found in 1959, and Muammar Gaddafi took power in 1969. In 2008 Italy apologized and promised $5 billion in investment. Old regional divisions resurfaced after 2011.',
  culture: [
    { name: 'Mbakbaka', text: 'Libyans made pasta their own by cooking it directly in a spicy tomato and meat stew.' },
    { name: 'Italian words in Libyan Arabic', text: 'Everyday speech has many borrowed terms, especially for tools, cars, and kitchens. Espresso and macchiato are café standards.' }
  ],
  trivia: [
    { q: 'What military first took place over Libya in 1911?', o: ['A bomb dropped from an airplane', 'A tank battle', 'A parachute jump', 'A radar search'], why: 'Italian pilot Giulio Gavotti threw small bombs by hand from his plane on 1 November 1911.' },
    { q: 'Italy banned which film about Omar al-Mukhtar in 1982?', o: ['Lion of the Desert', 'Lawrence of Arabia', 'The Battle of Algiers', 'Casablanca'], why: 'The authorities said it damaged the honor of the Italian army. It was shown on Italian TV in 2009.' }
  ],
  quiz: [
    { q: 'Which power did Italy take Libya from?', o: ['The Ottoman Empire', 'France', 'Egypt', 'Spain'], why: 'The war of 1911–12 ended nearly four centuries of Ottoman rule.' },
    { q: 'Who was Omar al-Mukhtar?', o: ['A resistance leader against Italy', 'An Ottoman admiral', 'The first king of Libya', 'An Italian governor'], why: 'His face later appeared on Libyan banknotes.' },
    { q: 'Who decided that Libya should become independent?', o: ['The United Nations', 'Italy alone', 'The Ottoman sultan', 'The Berlin Conference'], why: 'The powers were deadlocked, so the UN General Assembly settled it.' }
  ],
  sources: [
    { t: 'Italian Libya, Wikipedia', u: 'https://en.wikipedia.org/wiki/Italian_Libya' },
    { t: 'Ali Abdullatif Ahmida, Genocide in Libya (2020)' }
  ]
});

ATLAS.add({
  id: 'philippines', name: 'Philippines', ids: ['608'], level: 2, region: 'Asia',
  tagline: '"Three centuries in a convent and fifty years in Hollywood", plus an occupation.',
  notice: 'Filipinos declared independence in 1898. Look at how two empires responded.',
  before: 'The islands held many small states called barangays, linked by trade to China, Borneo, and beyond. Muslim sultanates ruled in Sulu and Mindanao.',
  arrival: 'Ferdinand Magellan arrived for Spain in 1521 and was killed at Mactan by the forces of the chief Lapulapu. Miguel López de Legazpi began lasting Spanish settlement in 1565 and took Manila in 1571.',
  periods: [
    { f: 1565, t: 1898, p: 'spain', label: 'Spanish rule', n: 'Friars and officials govern, but the Muslim south is never fully conquered.' },
    { f: 1762, t: 1764, p: 'britain', partial: true, label: 'British hold Manila', n: 'A brief occupation during the Seven Years\' War.' },
    { f: 1898, t: 1942, p: 'usa', label: 'American rule', n: 'The US buys the islands from Spain and fights the new Philippine Republic.' },
    { f: 1942, t: 1945, p: 'japan', label: 'Japanese occupation', n: 'Harsh wartime rule ends with the destruction of Manila.' },
    { f: 1945, t: 1946, p: 'usa', label: 'American rule restored', n: 'A short period before the promised independence.' }
  ],
  rule: 'Spain ruled mostly through Catholic friars, who controlled large estates. Manila became the hub of the galleon trade between China and Mexico. The United States set up English-language public schools and elected offices, but kept control of trade and defense.',
  resistance: 'The execution of the writer José Rizal in 1896 inflamed a revolution led by the Katipunan movement. After 1899, Filipinos fought the United States. At least 200,000 civilians died, mostly from hunger and disease. Guerrillas later fought Japan.',
  independence: 'Leaders declared independence from Spain on 12 June 1898. Spain sold the islands to the United States for $20 million that December anyway. Recognized independence came on 4 July 1946.',
  legacy: 'The Philippines is one of Southeast Asia\'s two mostly Christian countries, along with Timor-Leste. English and Filipino are official languages. Land inequality with Spanish roots persists, and US military access is still debated.',
  culture: [
    { name: 'The jeepney', text: 'After World War II, Filipinos stretched and decorated leftover American jeeps to make shared taxis covered in bright art.' },
    { name: 'Banana ketchup', text: 'The food scientist María Orosa is credited with creating it when tomatoes were scarce. It is the secret of sweet Filipino spaghetti.' },
    { name: 'Chavacano', text: 'This Spanish-based [[creole language]] is still spoken in Zamboanga and a few other places.' }
  ],
  trivia: [
    { q: 'Why do so many Filipinos have Spanish surnames?', o: ['A governor ordered families to choose from a catalog in 1849', 'They all descend from Spaniards', 'Spanish names were cheaper', 'They were taken from films'], why: 'Governor Clavería\'s decree aimed to make tax and census records easier to keep.' },
    { q: 'What were the first jeepneys made from?', o: ['Leftover US military jeeps', 'Spanish carriages', 'Japanese tanks', 'Fishing boats'], why: 'They were rebuilt to carry more passengers after the war.' }
  ],
  quiz: [
    { q: 'How did the United States gain the Philippines?', o: ['It paid Spain $20 million after a war', 'Filipinos voted for it', 'It bought it from Japan', 'Britain gave it away'], why: 'Filipinos had already declared independence and were not consulted.' },
    { q: 'What happened after the US took over?', o: ['A war with Filipino forces', 'Immediate independence', 'Spain returned', 'The islands joined China'], why: 'The Philippine–American War began in 1899.' },
    { q: 'Which area did Spain never fully control?', o: ['The Muslim south', 'Manila', 'Cebu', 'The galleon port'], why: 'The sultanates of Sulu and Mindanao resisted for centuries.' }
  ],
  sources: [
    { t: 'US Office of the Historian: The Philippine-American War', u: 'https://history.state.gov/milestones/1899-1913/war' },
    { t: 'History of the Philippines, Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_the_Philippines' },
    { t: 'Luis H. Francia, A History of the Philippines (2010)' }
  ]
});

ATLAS.add({
  id: 'indonesia', name: 'Indonesia', ids: ['360'], level: 2, region: 'Asia',
  tagline: 'A spice company becomes a state, goes bankrupt, and hands over an empire.',
  notice: 'Rule passed from a company to a government. Did life change for farmers?',
  before: 'These thousands of islands had powerful states, including the trading empire of Srivijaya and later Majapahit. By the 1500s many ports were Muslim sultanates. The Maluku Islands were the world\'s only source of cloves, nutmeg, and mace.',
  arrival: 'The Portuguese reached the Spice Islands in 1512. The Dutch East India Company (VOC), a [[chartered company]], was formed in 1602 and pushed rivals aside. It made Batavia, now Jakarta, its capital in 1619.',
  periods: [
    { f: 1512, t: 1605, p: 'portugal', partial: true, label: 'Portuguese spice forts', n: 'Small bases in Maluku.' },
    { f: 1605, t: 1800, p: 'netherlands', partial: true, label: 'Dutch East India Company', n: 'A trading company with its own army controls ports and much of Java.' },
    { f: 1800, t: 1811, p: 'netherlands', partial: true, label: 'Dutch state takes over', n: 'The VOC collapses in debt and corruption.' },
    { f: 1811, t: 1816, p: 'britain', partial: true, label: 'British Java', n: 'Britain takes Java during the wars against Napoleon.' },
    { f: 1816, t: 1910, p: 'netherlands', partial: true, label: 'Dutch East Indies expands', n: 'Conquest spreads island by island, including a long war in Aceh.' },
    { f: 1910, t: 1942, p: 'netherlands', label: 'Dutch East Indies', n: 'Nearly the whole archipelago is under Dutch rule.' },
    { f: 1942, t: 1945, p: 'japan', label: 'Japanese occupation', n: 'Forced labor and food seizures cause mass suffering.' },
    { f: 1945, t: 1949, p: 'netherlands', partial: true, label: 'Dutch try to return', n: 'War against the new Indonesian republic.' }
  ],
  rule: 'To control nutmeg, the VOC killed, enslaved, or drove out nearly all of the roughly 15,000 people of the Banda Islands in 1621. From 1830 the Dutch state made Javanese villages grow export crops such as coffee and sugar. The profits paid for railways in the Netherlands, while some districts of Java starved.',
  resistance: 'Prince Diponegoro led the Java War of 1825–30, in which about 200,000 Javanese died. Aceh fought for decades from 1873. In the 1900s, educated nationalists such as Sukarno built a mass movement.',
  independence: 'Sukarno and Mohammad Hatta declared independence on 17 August 1945, two days after Japan surrendered. The Dutch fought to return, but guerrilla war and pressure from the US and UN made them give up in December 1949.',
  legacy: 'Indonesia took its borders from the Dutch empire. The Dutch kept western New Guinea until 1962, and its status is still contested. The Dutch king apologized in 2020 for excessive violence in the independence war.',
  culture: [
    { name: 'Kroncong', text: 'Small guitars brought by Portuguese sailors became the heart of a gentle Indonesian music, later linked with the independence struggle.' },
    { name: 'Lapis legit', text: 'This "thousand-layer" cake uses European baking methods with Indonesian cinnamon, clove, and nutmeg.' },
    { name: 'Rijsttafel', text: 'Dutch colonists turned Indonesian meals into a showy banquet of many small dishes. It is now more common in the Netherlands than in Indonesia.' }
  ],
  trivia: [
    { q: 'In 1667 the Dutch confirmed their hold on the tiny nutmeg island of Run. Which island did England keep?', o: ['Manhattan', 'Jamaica', 'Singapore', 'Barbados'], why: 'The Treaty of Breda left each side with what it had taken. Nutmeg seemed the better prize.' },
    { q: 'What were cloves and nutmeg to world trade in 1500?', o: ['Spices that grew only in what is now eastern Indonesia', 'Common European herbs', 'Types of silk', 'Coins used in Java'], why: 'That rarity drew European fleets across the world.' }
  ],
  quiz: [
    { q: 'What was the VOC?', o: ['A trading company with the power to wage war', 'A Javanese kingdom', 'A Dutch church', 'A Portuguese navy'], why: 'It could sign treaties, mint coins, and run colonies.' },
    { q: 'What did the Dutch make villages do from 1830?', o: ['Grow export crops', 'Move to cities', 'Build ships', 'Learn Dutch'], why: 'It is known as the Cultivation System.' },
    { q: 'What happened after independence was declared in 1945?', o: ['Four years of war with the Dutch', 'The Dutch left at once', 'Japan stayed', 'Britain annexed Java'], why: 'The Netherlands recognized independence only in December 1949.' }
  ],
  sources: [
    { t: 'Dutch East Indies, Wikipedia', u: 'https://en.wikipedia.org/wiki/Dutch_East_Indies' },
    { t: 'David Van Reybrouck, Revolusi (2020)' }
  ]
});

ATLAS.add({
  id: 'malaysia', name: 'Malaysia', ids: ['458'], level: 2, region: 'Asia',
  tagline: 'One port, three European flags, then tin, rubber, and an English family of rajahs.',
  notice: 'This is the bridge to Level 3. Each part of the country was ruled in a different way.',
  before: 'In the 1400s the Sultanate of Melaka was one of the world\'s great ports. Merchants from China, India, Arabia, and Java met there, and Islam spread through the region. Borneo\'s coast was linked to the Sultanate of Brunei.',
  arrival: 'Portugal captured Melaka in 1511 and the Dutch took it from them in 1641. Britain started at Penang in 1786. An Anglo-Dutch treaty in 1824 split the region, leaving the Malay Peninsula to Britain and the islands to the south to the Dutch.',
  periods: [
    { f: 1511, t: 1641, p: 'portugal', partial: true, label: 'Portuguese Melaka', n: 'One fortified city, often under attack by its neighbors.' },
    { f: 1641, t: 1824, p: 'netherlands', partial: true, label: 'Dutch Melaka', n: 'The Dutch favor Batavia, so Melaka declines.' },
    { f: 1786, t: 1874, p: 'britain', partial: true, label: 'British ports, and Sarawak', n: 'Penang, Singapore, and Melaka become the Straits Settlements. The Brooke family starts ruling Sarawak in 1841.' },
    { f: 1874, t: 1941, p: 'britain', label: 'British Malaya and Borneo', n: 'Sultans keep their thrones but must accept British advice.' },
    { f: 1942, t: 1945, p: 'japan', label: 'Japanese occupation', n: 'The fall of Singapore shatters the image of British power.' },
    { f: 1945, t: 1957, p: 'britain', label: 'Britain returns', n: 'A communist insurgency, the Emergency, begins in 1948.' }
  ],
  rule: 'Britain used [[indirect rule]] in the Malay states. Tin mines drew workers from China, and rubber estates brought in workers from southern India. British officials kept the communities in separate jobs and schools. Sarawak belonged to the Brooke family, and a [[chartered company]] ran North Borneo, now Sabah.',
  resistance: 'Malay leaders killed the first British resident of Perak in 1875. In Sabah, Mat Salleh led a revolt in the 1890s. Mass protest in 1946 made Britain drop a plan that would have stripped the sultans of power.',
  independence: 'Parties representing Malays, Chinese, and Indians formed an alliance and negotiated independence for Malaya on 31 August 1957. Sabah, Sarawak, and Singapore joined to form Malaysia in 1963. Singapore left in 1965.',
  legacy: 'Colonial migration created a very diverse country, and politics is still often organized around ethnic groups. Sabah and Sarawak keep special rights agreed when they joined.',
  culture: [
    { name: 'Kopitiam coffee shops', text: 'Hainanese cooks who had worked in British homes opened cafés serving kaya toast, soft eggs, and strong local coffee.' },
    { name: 'Kristang', text: 'Descendants of Portuguese and local families in Melaka still speak this [[creole language]] and cook dishes such as devil curry.' }
  ],
  trivia: [
    { q: 'Who ruled Sarawak for about a century?', o: ['An English family called the White Rajahs', 'A Dutch bank', 'A Portuguese bishop', 'The Emperor of China'], why: 'James Brooke gained it from Brunei in 1841. The family gave it up to Britain in 1946.' },
    { q: 'Malaya\'s rubber trees came from seeds taken from which country?', o: ['Brazil', 'Congo', 'India', 'Vietnam'], why: 'Seeds were taken from Brazil in 1876, grown at Kew Gardens in London, and sent on to Asia.' }
  ],
  quiz: [
    { q: 'Which city passed from Portuguese to Dutch to British hands?', o: ['Melaka', 'Penang', 'Kuching', 'Kuala Lumpur'], why: 'Its position on the strait made it valuable to every empire.' },
    { q: 'What did the 1824 Anglo-Dutch treaty do?', o: ['Split the region between Britain and the Netherlands', 'Gave Malaya independence', 'Ended the rubber trade', 'Created Sarawak'], why: 'That line later became the border between Malaysia and Indonesia.' },
    { q: 'Why did British rule make Malaya more ethnically diverse?', o: ['Workers came for tin mines and rubber estates', 'Britain resettled Europeans', 'A famine drew refugees', 'Sultans invited settlers from Africa'], why: 'Large Chinese and Indian communities formed during this time.' }
  ],
  sources: [
    { t: 'British Malaya, Wikipedia', u: 'https://en.wikipedia.org/wiki/British_Malaya' },
    { t: 'Barbara Watson Andaya and Leonard Y. Andaya, A History of Malaysia (1982)' }
  ]
});
