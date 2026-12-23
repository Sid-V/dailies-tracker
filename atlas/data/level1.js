// In every quiz and trivia entry, the correct answer is listed first. The app shuffles the options.
// Periods: f = from year, t = to year, p = power key (null = local rule), partial = held only part of the territory,
// on = map shapes the period applies to (defaults to every shape in ids).

ATLAS.add({
  id: 'australia', name: 'Australia', ids: ['036'], level: 1, region: 'Oceania',
  tagline: 'A prison settlement that grew across a continent already full of nations.',
  notice: 'How a legal idea, that the land belonged to nobody, did as much work as soldiers.',
  before: 'Aboriginal and Torres Strait Islander peoples have lived here for at least 50,000 years. By the 1780s there were hundreds of nations speaking more than 250 languages. They managed the land with controlled burning, fish traps, and trade routes that crossed the continent.',
  arrival: 'James Cook claimed the east coast for Britain in 1770. In January 1788 the First Fleet landed at Sydney Cove to found a [[penal colony]]. Britain signed no treaty. Colonial law came to treat the continent as [[terra nullius]].',
  periods: [
    { f: 1788, t: 1829, p: 'britain', partial: true, label: 'Penal settlements', n: 'British settlement starts in Sydney and spreads along the coast.' },
    { f: 1829, t: 1901, p: 'britain', label: 'British colonies', n: 'By 1829 Britain claims the entire continent, which is later split into six colonies.' }
  ],
  rule: 'About 162,000 convicts were sent to Australia before transport ended in 1868. Free settlers followed, first for sheep pasture and then for gold in the 1850s. This was a [[settler colony]]: newcomers wanted the land itself. Disease, frontier massacres, and lost food sources killed a large share of the Indigenous population.',
  resistance: 'Pemulwuy, a Bidjigal man, led attacks on the Sydney settlement from 1790 until he was killed in 1802. Fighting continued on many frontiers for more than a century.',
  independence: 'The six colonies joined as a [[dominion]] on 1 January 1901. Full legal separation from Britain came in small steps and ended with the Australia Act of 1986. There was no single independence day, and Indigenous peoples had little say in any of it.',
  legacy: 'From the early 1900s into the 1970s, governments took many Aboriginal children from their families, now called the Stolen Generations. Parliament apologized in 2008. In 1992 the High Court\'s Mabo decision rejected terra nullius and recognized native title.',
  culture: [
    { name: 'Words in Australian English', text: 'English borrowed names for things settlers had never seen. "Kangaroo" comes from gangurru in the Guugu Yimithirr language of Queensland.' },
    { name: 'Outback cameleers', text: 'From 1860, cameleers from Afghanistan and British India carried supplies across the desert. They built some of Australia\'s first mosques.' }
  ],
  trivia: [
    { q: 'Which animal was brought to Australia to carry supplies across the desert, and now runs wild there?', o: ['Camel', 'Llama', 'Donkey-zebra cross', 'Elephant'], why: 'Camels came with cameleers from Afghanistan and British India. Their descendants now roam the outback.' },
    { q: 'The word "kangaroo" comes from which language?', o: ['Guugu Yimithirr', 'Dutch', 'Māori', 'Malay'], why: 'Cook\'s crew wrote down the Guugu Yimithirr word gangurru in 1770.' }
  ],
  quiz: [
    { q: 'What was the first British settlement in Australia for?', o: ['Holding convicts', 'Mining gold', 'Growing sugar', 'Trading spices'], why: 'The First Fleet founded a penal colony in 1788. The gold rushes came in the 1850s.' },
    { q: 'What did "terra nullius" let Britain ignore?', o: ['Indigenous ownership of the land', 'Dutch taxes', 'Convict rights', 'French treaties'], why: 'Treating the land as belonging to no one meant no treaty and no payment.' },
    { q: 'What did the 1992 Mabo decision do?', o: ['Recognized native title', 'Ended convict transport', 'Created the federation', 'Made Australia a republic'], why: 'The High Court rejected terra nullius and recognized that native title could still exist.' }
  ],
  sources: [
    { t: 'History of Australia, Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_Australia' },
    { t: 'Henry Reynolds, The Other Side of the Frontier (1981)' }
  ]
});

ATLAS.add({
  id: 'peru', name: 'Peru', ids: ['604'], level: 1, region: 'South America',
  tagline: 'The heart of the Inca Empire becomes the heart of Spanish South America.',
  notice: 'How the Spanish took over Inca systems, such as labor service, and bent them to a new purpose.',
  before: 'In the early 1500s the Inca state, Tawantinsuyu, stretched some 4,000 km along the Andes. It was linked by roads, storehouses, and labor owed to the state. Then an epidemic, probably smallpox, arrived ahead of the Spanish and helped set off a civil war between two royal brothers.',
  arrival: 'In November 1532 Francisco Pizarro, with fewer than 200 men, captured the emperor Atahualpa at Cajamarca. He took a huge ransom of gold and silver, then had Atahualpa killed in 1533. Thousands of Indigenous allies who opposed Inca rule helped the Spanish win.',
  periods: [
    { f: 1532, t: 1824, p: 'spain', label: 'Spanish rule', n: 'Lima, founded in 1535, becomes capital of the Viceroyalty of Peru.' }
  ],
  rule: 'Spain created the [[viceroyalty]] of Peru in 1542. Colonists used the [[encomienda]] to demand labor. The Spanish also adapted the Inca mita, a labor duty, to send men to deadly silver mines at Potosí, in today\'s Bolivia. Population fell steeply, mostly from disease made worse by overwork.',
  resistance: 'An independent Inca court held out at Vilcabamba until 1572. In 1780 a descendant of the Incas, Túpac Amaru II, led a huge uprising against taxes and forced labor. Spain crushed it and executed him in Cusco.',
  independence: 'José de San Martín declared independence in Lima on 28 July 1821. Spanish forces held the highlands until they lost the Battle of Ayacucho on 9 December 1824.',
  legacy: 'Land and power stayed with a mostly Spanish-descended elite long after independence. Quechua, the language family of the Incas, is still spoken by millions and has been an official language since 1975.',
  culture: [
    { name: 'The cajón', text: 'Enslaved Africans on the coast turned wooden shipping crates into drums. The cajón is now a symbol of Afro-Peruvian music and is played in flamenco too.' },
    { name: 'Cusco School painting', text: 'Indigenous and mixed-heritage artists trained in European religious art added Andean details such as local clothing, birds, and food.' }
  ],
  trivia: [
    { q: 'In a famous Last Supper painting in Cusco, what dish sits in front of Jesus?', o: ['Guinea pig', 'Roast llama', 'Ceviche', 'Turkey'], why: 'Marcos Zapata\'s painting of about 1753 shows cuy, an Andean delicacy, served at the table.' },
    { q: 'The cajón drum was first made from what?', o: ['Shipping crates', 'Hollow logs', 'Church doors', 'Ship barrels'], why: 'Enslaved Africans in Peru adapted wooden crates into percussion.' }
  ],
  quiz: [
    { q: 'What weakened the Inca state just before Pizarro arrived?', o: ['An epidemic and a civil war', 'A Portuguese invasion', 'A failed gold trade', 'An earthquake'], why: 'Disease moved faster than the Spanish and helped trigger a war over who would rule.' },
    { q: 'What was the mita under Spanish rule?', o: ['A forced labor draft', 'A gold coin', 'A church court', 'A sailing route'], why: 'It began as Inca labor service. Spain used it to send workers to silver mines.' },
    { q: 'Which battle ended Spanish power in Peru?', o: ['Ayacucho, 1824', 'Cajamarca, 1532', 'Vilcabamba, 1572', 'Boyacá, 1819'], why: 'Independence was declared in 1821 but secured at Ayacucho three years later.' }
  ],
  sources: [
    { t: 'Spanish conquest of the Inca Empire, Wikipedia', u: 'https://en.wikipedia.org/wiki/Spanish_conquest_of_the_Inca_Empire' },
    { t: 'Kim MacQuarrie, The Last Days of the Incas (2007)' }
  ]
});

ATLAS.add({
  id: 'mexico', name: 'Mexico', ids: ['484'], level: 1, region: 'North America',
  tagline: 'Local rivals, a small Spanish force, and smallpox bring down an empire.',
  notice: 'The Aztec Empire did not fall to a few hundred Spaniards alone. Look for who fought beside them.',
  before: 'Central Mexico was led by the Mexica of Tenochtitlan, whose alliance is often called the Aztec Empire. Their island capital was one of the largest cities in the world. Many conquered peoples resented paying them tribute, and the state of Tlaxcala was still at war with them.',
  arrival: 'Hernán Cortés landed in 1519 and allied with Tlaxcala and other rivals of the Mexica. Smallpox struck the capital in 1520. After a long siege by Spanish troops and a far larger number of Indigenous allies, Tenochtitlan fell on 13 August 1521.',
  periods: [
    { f: 1521, t: 1821, p: 'spain', label: 'New Spain', n: 'Spain rules from Mexico City, built on the ruins of Tenochtitlan.' },
    { f: 1862, t: 1867, p: 'france', partial: true, label: 'French intervention', n: 'Decades after independence, France invades and installs an Austrian archduke, Maximilian, as emperor. Mexican forces defeat him in 1867.' }
  ],
  rule: 'New Spain became a [[viceroyalty]] in 1535. Silver from mines such as Zacatecas paid for Spanish wars and trade with China. The [[encomienda]] and later debt tied Indigenous people to Spanish estates. Over the first century the Indigenous population may have fallen by 80 to 90 percent, mainly from repeated epidemics.',
  resistance: 'Resistance ran from the Mixtón War of the 1540s to Maya uprisings in Yucatán. Many communities also fought in court, using Spanish law to defend their land.',
  independence: 'On 16 September 1810 the priest Miguel Hidalgo called for revolt in the town of Dolores. After eleven years of war, Mexico became independent in September 1821.',
  legacy: 'Most Mexicans today have both Indigenous and Spanish ancestry, and many also have African roots. More than 60 Indigenous languages are still spoken. Unequal land ownership from the colonial era helped cause the Revolution of 1910.',
  culture: [
    { name: 'Mole poblano', text: 'This sauce joins Mexican chiles and chocolate with spices, nuts, and seeds that arrived through Spanish trade.' },
    { name: 'Talavera pottery', text: 'Potters in Puebla mixed Spanish glazing methods with local clay and designs. Blue-and-white Chinese porcelain, shipped in through Acapulco, also shaped the style.' }
  ],
  trivia: [
    { q: 'The Manila galleons linked Acapulco to which present-day country?', o: ['The Philippines', 'Japan', 'Spain', 'Peru'], why: 'From 1565 to 1815 the ships carried American silver west and Asian silk, spices, and porcelain east.' },
    { q: 'Before the Spanish came, what food item also worked as money in central Mexico?', o: ['Cacao beans', 'Corn cobs', 'Vanilla pods', 'Dried chiles'], why: 'Cacao beans bought everyday goods and also made a prized drink.' }
  ],
  quiz: [
    { q: 'Who made up most of the force that took Tenochtitlan?', o: ['Indigenous allies such as the Tlaxcalans', 'Spanish soldiers', 'Portuguese sailors', 'Enslaved Africans'], why: 'Spaniards were a small part of the attacking army. Local rivalries were decisive.' },
    { q: 'What was New Spain\'s most important export?', o: ['Silver', 'Cotton', 'Rubber', 'Tea'], why: 'Mexican silver flowed to Spain and across the Pacific to China.' },
    { q: 'What was the main cause of the steep fall in Indigenous population?', o: ['Epidemic disease', 'Emigration', 'Volcanoes', 'A single battle'], why: 'New diseases came in waves. Violence, hunger, and overwork made them deadlier.' }
  ],
  sources: [
    { t: 'Spanish conquest of the Aztec Empire, Wikipedia', u: 'https://en.wikipedia.org/wiki/Spanish_conquest_of_the_Aztec_Empire' },
    { t: 'Camilla Townsend, Fifth Sun: A New History of the Aztecs (2019)' }
  ]
});

ATLAS.add({
  id: 'brazil', name: 'Brazil', ids: ['076'], level: 1, region: 'South America',
  tagline: 'Sugar, gold, and slavery on a vast scale, then a king who moved in.',
  notice: 'Independence here was led by a member of the royal family. Ask who gained from it and who did not.',
  before: 'Several million people lived in what is now Brazil, among them Tupi-speaking farmers along the coast and large settled societies in the Amazon. They had no single state or ruler.',
  arrival: 'Pedro Álvares Cabral landed in April 1500. The Treaty of Tordesillas of 1494 had already divided new lands between Spain and Portugal. Permanent Portuguese settlement began in the 1530s.',
  periods: [
    { f: 1500, t: 1822, p: 'portugal', label: 'Portuguese rule', n: 'Settlement starts on the coast and moves inland with slave raids, ranching, and gold.' },
    { f: 1630, t: 1654, p: 'netherlands', partial: true, label: 'Dutch Brazil', n: 'The Dutch West India Company holds the sugar-rich northeast until it is driven out.' }
  ],
  rule: 'Sugar [[plantation]] owners first enslaved Indigenous people, then turned to the [[transatlantic slave trade]]. About 4.8 million enslaved Africans arrived in Brazil, more than in any other country. Gold found in Minas Gerais in the 1690s drew a rush of settlers and captives inland.',
  resistance: 'People who escaped slavery founded free communities called quilombos. The largest, Palmares, lasted most of the 1600s and held thousands of people. Its leader Zumbi was killed in 1695.',
  independence: 'When Napoleon invaded Portugal, the royal court sailed to Rio de Janeiro and ran the empire from there. After the king went home, his son Pedro declared independence on 7 September 1822 and became emperor of Brazil.',
  legacy: 'Slavery continued until 1888, later than anywhere else in the Americas. Brazil has the largest population of African descent outside Africa, and deep racial and land inequality remains.',
  culture: [
    { name: 'Capoeira', text: 'Enslaved Africans and their descendants created this mix of fight, dance, and music. It was banned for years and is now recognized by UNESCO.' },
    { name: 'Candomblé and samba', text: 'Candomblé kept West and Central African religions alive, often behind the names of Catholic saints. Samba grew out of the same Afro-Brazilian communities.' }
  ],
  trivia: [
    { q: 'What is Brazil named after?', o: ['A tree', 'A king', 'A river', 'A sailor'], why: 'Brazilwood gave a red dye that was the first major Portuguese export.' },
    { q: 'Which city in the Americas once served as the capital of a European empire?', o: ['Rio de Janeiro', 'Lima', 'Buenos Aires', 'Havana'], why: 'Rio was home to the Portuguese court from 1808 to 1821.' }
  ],
  quiz: [
    { q: 'Which crop first drove slavery in colonial Brazil?', o: ['Sugar', 'Coffee', 'Tobacco', 'Rubber'], why: 'Sugar dominated the 1500s and 1600s. Coffee became the leading crop in the 1800s.' },
    { q: 'What was a quilombo?', o: ['A community of people who escaped slavery', 'A sugar mill', 'A gold tax', 'A Portuguese fort'], why: 'Palmares was the largest and best known.' },
    { q: 'Who declared Brazil independent in 1822?', o: ['Pedro, son of the Portuguese king', 'Zumbi', 'Simón Bolívar', 'A Dutch governor'], why: 'He became Emperor Pedro I, and slavery continued for another 66 years.' }
  ],
  sources: [
    { t: 'Colonial Brazil, Wikipedia', u: 'https://en.wikipedia.org/wiki/Colonial_Brazil' },
    { t: 'SlaveVoyages database', u: 'https://www.slavevoyages.org/' },
    { t: 'Lilia Schwarcz and Heloisa Starling, Brazil: A Biography (2018)' }
  ]
});

ATLAS.add({
  id: 'kenya', name: 'Kenya', ids: ['404'], level: 1, region: 'Africa',
  tagline: 'A railway, a land grab, and an uprising that shook the British Empire.',
  notice: 'Follow the land. Almost every conflict in this story comes back to who lost it.',
  before: 'Kenya was home to farming peoples such as the Kikuyu, herders such as the Maasai, and Swahili city-states on the coast that had traded across the Indian Ocean for centuries. Portugal held parts of the coast in the 1500s and 1600s, and Omani Arabs drove it out in 1698.',
  arrival: 'After the [[Berlin Conference]], Britain and Germany divided East Africa between them. A British [[chartered company]] arrived in 1888. When it ran short of money, the government declared the East Africa [[protectorate]] in 1895.',
  periods: [
    { f: 1593, t: 1698, p: 'portugal', partial: true, label: 'Portuguese coast', n: 'Fort Jesus in Mombasa anchors a thin coastal presence.' },
    { f: 1895, t: 1920, p: 'britain', label: 'British protectorate', n: 'The Uganda Railway opens the interior to settlers.' },
    { f: 1920, t: 1963, p: 'britain', label: 'British crown colony', n: 'White settlers gain political power and the best highland farms.' }
  ],
  rule: 'Britain set aside the fertile "White Highlands" for European settlers. Africans were moved to reserves, taxed so they would have to work for wages, and made to carry a pass called the kipande. More than 30,000 workers came from British India to build the railway, and thousands died.',
  resistance: 'The Nandi fought the railway for years until their leader Koitalel arap Samoei was shot at a meeting in 1905. In 1952 the Mau Mau uprising, led mainly by Kikuyu who had lost land, began. Britain answered with mass detention, torture, and more than 1,000 hangings.',
  independence: 'The uprising was defeated, but it made colonial rule too costly to keep. Kenya became independent on 12 December 1963, with Jomo Kenyatta as its first leader.',
  legacy: 'Land ownership is still a source of conflict. In 2013 Britain expressed regret for the torture of detainees and paid compensation to 5,228 survivors.',
  culture: [
    { name: 'Chapati and chai', text: 'Workers and traders from British India brought flatbread and spiced milky tea. Both are now everyday Kenyan food.' },
    { name: 'Sheng', text: 'Young people in Nairobi\'s crowded neighborhoods blended Swahili, English, and other Kenyan languages into a fast-changing slang.' }
  ],
  trivia: [
    { q: 'What nickname did critics give the Uganda Railway?', o: ['The Lunatic Express', 'The Iron Lion', 'The Ghost Train', 'The Empire Arrow'], why: 'Its huge cost and dangers, including man-eating lions at Tsavo, made it a target in Britain.' },
    { q: 'Which everyday Kenyan foods arrived with workers and traders from British India?', o: ['Chapati and chai', 'Ugali and sukuma', 'Pizza and coffee', 'Couscous and mint tea'], why: 'Both became Kenyan staples.' }
  ],
  quiz: [
    { q: 'What were the "White Highlands"?', o: ['Fertile land reserved for European settlers', 'Snowy mountain parks', 'Mission schools', 'Cotton warehouses'], why: 'African families were pushed off this land into reserves or low-paid farm work.' },
    { q: 'What was the main grievance behind the Mau Mau uprising?', o: ['Loss of land', 'A tax on tea', 'Religious law', 'The loss of the coast to Oman'], why: 'Many fighters were Kikuyu whose families had lost farmland.' },
    { q: 'When did Kenya become independent?', o: ['1963', '1920', '1952', '1980'], why: 'Independence came on 12 December 1963, still celebrated as Jamhuri Day.' }
  ],
  sources: [
    { t: 'History of Kenya, Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_Kenya' },
    { t: 'David Anderson, Histories of the Hanged (2005)' }
  ]
});

ATLAS.add({
  id: 'nigeria', name: 'Nigeria', ids: ['566'], level: 1, region: 'Africa',
  tagline: 'Hundreds of peoples, joined into one country by a British signature.',
  notice: 'Britain ruled the north and south differently. See how that shaped the country after 1960.',
  before: 'The region held many states: the Sokoto Caliphate in the north, Yoruba kingdoms such as Oyo, the Kingdom of Benin with its famous bronzes, and Igbo communities that mostly governed themselves without kings. European ships had bought enslaved people on this coast for centuries.',
  arrival: 'Britain bombarded Lagos in 1851 and annexed it in 1861. The Royal Niger Company, a [[chartered company]], took control along the Niger River. In 1897 British troops burned Benin City and looted thousands of artworks. Northern Nigeria was conquered by 1903.',
  periods: [
    { f: 1861, t: 1900, p: 'britain', partial: true, label: 'Lagos and the Niger Company', n: 'British power spreads from the coast and along the rivers.' },
    { f: 1900, t: 1914, p: 'britain', label: 'Two protectorates', n: 'Northern and Southern Nigeria are ruled separately.' },
    { f: 1914, t: 1960, p: 'britain', label: 'Colony and Protectorate of Nigeria', n: 'Frederick Lugard joins north and south on 1 January 1914.' }
  ],
  rule: 'Nigeria became the model for [[indirect rule]]. In the north, emirs kept their thrones and collected taxes for Britain. In Igbo areas, which had no kings, officials invented "warrant chiefs", who were widely hated. Farmers were pushed toward export crops such as palm oil, cocoa, and groundnuts.',
  resistance: 'In 1929 thousands of women in the southeast rose up against warrant chiefs and feared taxes. Colonial troops killed about 50 of them. The Women\'s War forced Britain to change how it governed the region.',
  independence: 'Newspapers, unions, and parties pushed for self-government. Leaders such as Nnamdi Azikiwe and Obafemi Awolowo negotiated with Britain, and Nigeria became independent on 1 October 1960.',
  legacy: 'Regional rivalry fed the civil war of 1967–70, when Biafra tried to break away and perhaps a million or more people died, many from hunger. Some looted Benin Bronzes have been returned in recent years, but many are still in foreign museums.',
  culture: [
    { name: 'Nigerian Pidgin', text: 'It grew from trade between Africans and Europeans on the coast. Tens of millions of people from different groups now share it, and it has its own radio news.' },
    { name: 'Afrobeat', text: 'Fela Kuti mixed Yoruba rhythms and West African highlife with American jazz and funk in the late 1960s, and used it to attack corruption and colonial thinking.' }
  ],
  trivia: [
    { q: 'Who suggested the name "Nigeria"?', o: ['A British journalist, Flora Shaw', 'Queen Victoria', 'Fela Kuti', 'The Sultan of Sokoto'], why: 'She proposed it in The Times in 1897. She later married Frederick Lugard.' },
    { q: 'The Benin Bronzes were looted in 1897 from a city in which present-day country?', o: ['Nigeria', 'Benin', 'Ghana', 'Togo'], why: 'Benin City is in southern Nigeria. The country now called Benin is next door.' }
  ],
  quiz: [
    { q: 'What happened in Nigeria in 1914?', o: ['North and south were joined', 'It became independent', 'Germany invaded', 'Slavery began'], why: 'Lugard merged two very different protectorates into one colony.' },
    { q: 'Why did indirect rule cause trouble in Igbo areas?', o: ['Britain invented chiefs where none had ruled', 'There were too many emirs', 'People refused to trade', 'France had a rival claim'], why: 'Most Igbo communities had no kings, so warrant chiefs had little legitimacy.' },
    { q: 'What was the Women\'s War of 1929 about?', o: ['Taxes and warrant chiefs', 'Joining the army', 'The price of cloth', 'A new language'], why: 'Women organized across a wide region and forced reforms.' }
  ],
  sources: [
    { t: 'Colonial Nigeria, Wikipedia', u: 'https://en.wikipedia.org/wiki/Colonial_Nigeria' },
    { t: 'Toyin Falola and Matthew Heaton, A History of Nigeria (2008)' }
  ]
});

ATLAS.add({
  id: 'mozambique', name: 'Mozambique', ids: ['508'], level: 1, region: 'Africa',
  tagline: 'Nearly 500 years of Portuguese presence, but far fewer of real control.',
  notice: 'A long claim on a map is not the same as control on the ground.',
  before: 'Swahili ports such as Sofala traded gold and ivory from inland states, including Great Zimbabwe and later Mutapa, to merchants from Arabia, Persia, and India.',
  arrival: 'Vasco da Gama passed through in 1498. Portugal seized Sofala in 1505 and Mozambique Island soon after, hoping to control the gold trade and supply its ships to India.',
  periods: [
    { f: 1505, t: 1891, p: 'portugal', partial: true, label: 'Coastal forts and river estates', n: 'Portugal holds ports and some estates on the Zambezi, while African states rule most of the land.' },
    { f: 1891, t: 1975, p: 'portugal', label: 'Portuguese colony', n: 'Borders are agreed with Britain in 1891 and the interior is conquered.' }
  ],
  rule: 'Portugal was too poor to run the whole territory, so it rented large areas to private companies with their own police and taxes. Under a system called chibalo, Africans were made to do [[forced labor]] on roads and plantations. Farmers were also forced to grow cotton for Portuguese mills.',
  resistance: 'The Gaza Empire under Gungunhana resisted until Portugal captured him in 1895. In 1960 troops fired on protesters at Mueda. The liberation movement FRELIMO began an armed struggle in 1964.',
  independence: 'Portuguese soldiers tired of colonial wars overthrew their own dictatorship in April 1974, in the Carnation Revolution. Mozambique became independent on 25 June 1975 under Samora Machel.',
  legacy: 'Most Portuguese settlers left at once and some wrecked equipment as they went. Few Mozambicans had been allowed much schooling. A civil war from 1977 to 1992, fed by neighboring white-minority governments, killed about a million people.',
  culture: [
    { name: 'Piri-piri', text: 'Portuguese ships brought chiles from the Americas to Africa, part of the [[Columbian Exchange]]. Cooks in Mozambique and Angola made fiery sauces that are now known around the world.' },
    { name: 'Marrabenta', text: 'This dance music from the capital mixed local rhythms with Portuguese folk music, first played on homemade guitars.' }
  ],
  trivia: [
    { q: 'What is unusual about Mozambique\'s flag?', o: ['It shows a modern rifle', 'It is not a rectangle', 'It has a lion', 'It has no colors'], why: 'It is the only national flag with a modern firearm. The rifle stands for defense, beside a hoe and a book.' },
    { q: 'Piri-piri sauce depends on chiles that first came from where?', o: ['The Americas', 'India', 'Mozambique', 'Portugal'], why: 'Chiles are American plants spread by Portuguese trade.' }
  ],
  quiz: [
    { q: 'For most of the period before 1891, what did Portugal really control?', o: ['Ports and some river estates', 'All of Mozambique', 'Only the far north', 'Nothing at all'], why: 'African states ruled most of the interior until the late 1800s.' },
    { q: 'What was chibalo?', o: ['Forced labor', 'A dance', 'A peace treaty', 'A type of boat'], why: 'It supplied cheap workers long after slavery was formally abolished.' },
    { q: 'What event in Portugal opened the way to independence?', o: ['The Carnation Revolution of 1974', 'The Berlin Conference', 'World War I', 'The Lisbon earthquake'], why: 'Officers tired of the colonial wars toppled the dictatorship.' }
  ],
  sources: [
    { t: 'Portuguese Mozambique, Wikipedia', u: 'https://en.wikipedia.org/wiki/Portuguese_Mozambique' },
    { t: 'Malyn Newitt, A Short History of Mozambique (2017)' }
  ]
});

ATLAS.add({
  id: 'korea', name: 'Korea', ids: ['410', '408'], level: 1, region: 'Asia',
  tagline: 'A kingdom absorbed by its neighbor, then split in two on liberation.',
  notice: 'Colonizers were not always European or far away. Compare Japan\'s methods with the others you have read about.',
  before: 'The Joseon dynasty ruled a single Korean kingdom from 1392. It had its own alphabet, Hangul, a strong scholar class, and close ties to China. In the late 1800s China, Japan, and Russia competed for influence over it.',
  arrival: 'Japan forced Korea to open its ports in 1876. After beating China in 1895 and Russia in 1905, Japan made Korea a [[protectorate]]. Full [[annexation]] came in August 1910.',
  periods: [
    { f: 1905, t: 1910, p: 'japan', label: 'Japanese protectorate', n: 'Japan controls foreign affairs and forces Emperor Gojong to step down.' },
    { f: 1910, t: 1945, p: 'japan', label: 'Japanese colony', n: 'A Japanese governor-general rules from Seoul.' },
    { f: 1945, t: 1948, p: 'russia', on: ['408'], label: 'Soviet zone (north)', n: 'Soviet troops occupy the area north of the 38th parallel.' },
    { f: 1945, t: 1948, p: 'usa', on: ['410'], label: 'US zone (south)', n: 'American troops occupy the south.' }
  ],
  rule: 'Japan built railways, factories, and schools, mostly to serve its own economy. Rice was shipped to Japan while many Koreans went hungry. From the late 1930s, [[assimilation]] hardened: Korean was pushed out of schools and families were pressed to take Japanese names. Many people were sent to do [[forced labor]], and women, known by the euphemism "comfort women", were forced into sexual slavery for the army.',
  resistance: 'On 1 March 1919 huge peaceful crowds read out a declaration of independence. Japan crushed the movement and killed many protesters. Exiles then set up a provisional government in Shanghai, and others fought in Manchuria.',
  independence: 'Japan\'s defeat ended its rule on 15 August 1945. The United States and Soviet Union divided the peninsula at the 38th parallel. Two rival states were declared in 1948, and war followed from 1950 to 1953.',
  legacy: 'Korea remains divided. Disputes over forced labor and "comfort women" still trouble relations between Japan and South Korea. The day of liberation, 15 August, is a holiday in both Koreas.',
  culture: [
    { name: 'Trot music', text: 'This sentimental pop style took shape in the 1920s and 1930s, mixing Korean singing with Japanese popular song and Western dance beats.' },
    { name: 'Budae-jjigae', text: 'This one comes from the US military presence after the war. Hungry cooks near bases put surplus sausage and canned ham into spicy Korean stew.' }
  ],
  trivia: [
    { q: 'Why did a Korean newspaper alter a photo of the 1936 Olympic marathon winner?', o: ['To erase the Japanese flag from his shirt', 'To hide an injury', 'To add a crown', 'To change his shoes'], why: 'Sohn Kee-chung was made to run for Japan. The Dong-a Ilbo removed the flag, and the authorities suspended the paper.' },
    { q: 'What gives the Korean stew budae-jjigae its name, "army base stew"?', o: ['Surplus food from US bases', 'A Joseon general', 'Japanese navy rations', 'The shape of the pot'], why: 'Cooks used canned ham and sausage from American bases after the Korean War.' }
  ],
  quiz: [
    { q: 'Which country annexed Korea in 1910?', o: ['Japan', 'China', 'Russia', 'Britain'], why: 'Japan had already made Korea a protectorate in 1905.' },
    { q: 'What was the March 1st Movement?', o: ['Mass protests for independence', 'A Japanese holiday', 'A rice harvest plan', 'A naval battle'], why: 'It began on 1 March 1919 and spread across the country.' },
    { q: 'How did liberation lead to division?', o: ['The US and USSR occupied separate halves', 'Japan kept the south', 'China annexed the north', 'Voters chose to split'], why: 'The line at the 38th parallel was meant to be temporary.' }
  ],
  sources: [
    { t: 'Korea under Japanese rule, Wikipedia', u: 'https://en.wikipedia.org/wiki/Korea_under_Japanese_rule' },
    { t: 'Bruce Cumings, Korea\'s Place in the Sun (updated edition 2005)' }
  ]
});

ATLAS.add({
  id: 'congo', name: 'DR Congo', ids: ['180'], level: 1, region: 'Africa',
  tagline: 'First the private property of one king, then a Belgian colony.',
  notice: 'The first "owner" was a person, not a country. Look at what that allowed.',
  before: 'The Kingdom of Kongo, near the coast, had ambassadors in Europe by the 1500s. Inland, the Luba, Lunda, and Kuba kingdoms were centers of trade and art. The Atlantic slave trade had already done great damage in the west.',
  arrival: 'King Leopold II of Belgium hired the explorer Henry Morton Stanley to collect treaties from local chiefs. Leopold presented his plan as a humanitarian project, and around the time of the [[Berlin Conference]] in 1884–85 other powers recognized his claim.',
  periods: [
    { f: 1885, t: 1908, p: 'belgium', label: 'Congo Free State', n: 'The personal possession of Leopold II, who never visits it.' },
    { f: 1908, t: 1960, p: 'belgium', label: 'Belgian Congo', n: 'Belgium takes over after an international scandal.' }
  ],
  rule: 'Demand for rubber made Leopold rich. Villages had to deliver quotas under threat from his army, the Force Publique. Soldiers burned villages, took hostages, and cut off hands. Violence, hunger, and disease killed huge numbers. Estimates run into the millions but are uncertain, because there was no census. Belgium later ended the worst abuses but kept [[forced labor]] and focused on mines.',
  resistance: 'Many communities fought back or fled, and Force Publique soldiers mutinied. Abroad, the witness of Congolese survivors, the photographs of Alice Seeley Harris, and the campaign of E. D. Morel built one of the first modern human rights movements.',
  independence: 'Riots in Kinshasa in 1959 led Belgium to rush its exit. The Congo became independent on 30 June 1960 under Patrice Lumumba. He was overthrown within months and murdered in January 1961, with Belgian involvement.',
  legacy: 'Belgium had trained very few Congolese for senior jobs, and foreign powers fought over the country\'s minerals. Joseph Mobutu, backed by the West, ruled as a dictator until 1997. In 2020 Belgium\'s king expressed regret for colonial abuses.',
  culture: [
    { name: 'Congolese rumba', text: 'Rhythms carried to Cuba by enslaved Central Africans came back on records in the 1930s and 1940s. Musicians in Kinshasa and Brazzaville made them their own. UNESCO listed the style in 2021.' },
    { name: 'La Sape', text: 'Sapeurs turned European suits into an art of elegance and wit. The style has roots in the colonial era, when clothes signaled status.' }
  ],
  trivia: [
    { q: 'How many times did King Leopold II visit the Congo?', o: ['Never', 'Once', 'Twice', 'Every year'], why: 'He ruled a territory about 75 times the size of Belgium without ever seeing it.' },
    { q: 'What from the Congo was used in the first atomic bombs?', o: ['Uranium', 'Copper wire', 'Rubber', 'Diamonds'], why: 'The Shinkolobwe mine supplied unusually rich uranium ore to the Manhattan Project.' }
  ],
  quiz: [
    { q: 'Who owned the Congo Free State?', o: ['King Leopold II personally', 'The Belgian parliament', 'A French company', 'The League of Nations'], why: 'Belgium itself took over only in 1908.' },
    { q: 'Which product drove the worst violence?', o: ['Rubber', 'Coffee', 'Gold', 'Cotton'], why: 'The boom in tires sent rubber prices, and quotas, soaring.' },
    { q: 'Why are estimates of the death toll so uncertain?', o: ['No census had been taken', 'Few people lived there', 'Belgium published exact figures', 'It happened too long ago to study'], why: 'Historians agree the losses were enormous but not on a number.' }
  ],
  sources: [
    { t: 'Congo Free State, Wikipedia', u: 'https://en.wikipedia.org/wiki/Congo_Free_State' },
    { t: 'UNESCO: Congolese rumba', u: 'https://ich.unesco.org/en/RL/congolese-rumba-01711' },
    { t: 'Adam Hochschild, King Leopold\'s Ghost (1998)' }
  ]
});

ATLAS.add({
  id: 'kazakhstan', name: 'Kazakhstan', ids: ['398'], level: 1, region: 'Asia',
  tagline: 'A land empire crosses the steppe, one fort at a time.',
  notice: 'No oceans were crossed here. Consider whether that makes it less of a colony.',
  before: 'The Kazakh Khanate formed in the 1400s. Most Kazakhs were herders who moved with the seasons across a huge grassland. They were grouped into three large divisions called zhuzes, each with its own khans.',
  arrival: 'Under attack from the Dzungars to the east, Abul Khair Khan swore loyalty to Russia in 1731, seeking protection. Russia treated this as submission. It built lines of forts and abolished the title of khan in the 1820s.',
  periods: [
    { f: 1731, t: 1822, p: 'russia', partial: true, label: 'Russian influence', n: 'Some khans swear loyalty while forts advance into the steppe.' },
    { f: 1822, t: 1917, p: 'russia', label: 'Russian Empire', n: 'Direct rule grows, and the south is conquered by the 1860s.' },
    { f: 1920, t: 1991, p: 'russia', label: 'Soviet rule', n: 'A Soviet republic with its own borders, controlled from Moscow.' }
  ],
  rule: 'More than a million Slavic peasants settled on the best pasture before 1917, blocking herding routes. Soviet leaders then forced herders onto collective farms and seized their animals. The famine of 1930–33 killed about 1.5 million people, including more than a third of all Kazakhs.',
  resistance: 'Kenesary Kasymov led a ten-year revolt from 1837 to 1847. In 1916 Central Asians rose up against being drafted for wartime labor. During the 1917 revolutions the Alash movement briefly set up a Kazakh government.',
  independence: 'Protests in Almaty in December 1986, when Moscow appointed an outsider as leader, showed growing anger. Kazakhstan declared independence on 16 December 1991, days before the Soviet Union ended.',
  legacy: 'Kazakhs had become a minority in their own land and are a majority again today. Russian is still widely spoken. The Soviets carried out 456 nuclear tests at Semipalatinsk, and nearby families still live with the health effects. Historians debate how far the word "colonial" fits the Soviet period.',
  culture: [
    { name: 'Korean carrot salad', text: 'Stalin deported ethnic Koreans to Central Asia in 1937. Without napa cabbage for kimchi, they used carrots. Morkovcha is now loved across the former Soviet Union.' },
    { name: 'Kazakh opera and orchestra', text: 'Soviet-era musicians arranged steppe melodies for opera houses and large folk orchestras built around the two-string dombra.' }
  ],
  trivia: [
    { q: 'Which milestone happened at Baikonur in Kazakhstan in 1961?', o: ['The first human spaceflight', 'The first Moon landing', 'The first satellite photo of Earth', 'The first space station launch'], why: 'Yuri Gagarin launched from Baikonur. Russia still leases the site.' },
    { q: 'Why is a carrot salad called "Korean" across Central Asia?', o: ['Deported Koreans invented it as a stand-in for kimchi', 'The carrots came from Seoul', 'A Korean chef sold it in Moscow', 'It is a translation error'], why: 'Families deported in 1937 worked with the vegetables they could find.' }
  ],
  quiz: [
    { q: 'Why did Abul Khair Khan turn to Russia in 1731?', o: ['For protection from the Dzungars', 'To buy ships', 'To join a crusade', 'To sell land'], why: 'He wanted an ally. Russia used the oath as a claim to rule.' },
    { q: 'What caused the famine of 1930–33?', o: ['Forced collective farming and seizure of herds', 'A locust swarm', 'A war with China', 'A volcanic winter'], why: 'Soviet policy destroyed the herding economy that people depended on.' },
    { q: 'What makes this case different from most others in Level 1?', o: ['The empire expanded over land', 'There was no resistance', 'No settlers came', 'It ended before 1800'], why: 'Russia expanded into neighboring land rather than overseas.' }
  ],
  sources: [
    { t: 'History of Kazakhstan, Wikipedia', u: 'https://en.wikipedia.org/wiki/History_of_Kazakhstan' },
    { t: 'Sarah Cameron, The Hungry Steppe (2018)' }
  ]
});
