// Site-specific notes researched from the cited sources. Missing entries are intentionally
// omitted when three distinctive facts could not be verified without guessing.
type Fact = {heading:string; text:string; source:string};
const f=(heading:string,text:string,source:string):Fact=>({heading,text,source});
export const peethaFacts:Record<number,Fact[]>={
0:[
 f('A golden tongue','The image of Kali is recognized by its striking gold tongue and three eyes.','https://www.incredibleindia.gov.in/en/west-bengal/kolkata/kalighat-temple'),
 f('A nineteenth-century shrine','The present temple was completed around 1809 under the patronage of the Sabarna Roy Chowdhury family.','https://www.incredibleindia.gov.in/en/west-bengal/kolkata/kalighat-temple'),
 f('More than one tradition','A separate Radha–Krishna shrine stands within the complex, reflecting the coexistence of different devotional traditions.','https://www.incredibleindia.gov.in/en/west-bengal/kolkata/kalighat-temple')],
1:[
 f('A goddess in stone','Here the Goddess is worshipped in the form of a stone rather than a human-shaped image.','https://www.hinduscriptures.in/sacred-places/shakti-peethas/maa-kiriteswari'),
 f('Old and new together','The present shrine stands close to the remains of an older temple, among several other historic shrines.','https://censusindia.gov.in/nada/index.php/catalog/1340/download/4374/DH_2011_1907_PART_A_DCHB_MURSHIDABAD.pdf'),
 f('A new-moon observance','A special ritual is held here on the new moon, when the night sky is darkest.','https://www.hinduscriptures.in/sacred-places/shakti-peethas/maa-kiriteswari')],
3:[
 f('Found by a shepherd','Local tradition says a shepherd discovered the black stone image worshipped at the shrine.','https://adisthan.com/places/maa-mangal-chandika-temple-ujani'),
 f('A place in Bengali poetry','The area is linked with Ujjaninagar, a town in the medieval Bengali Chandimangal poems about the merchant Dhanapati.','https://adisthan.com/places/maa-mangal-chandika-temple-ujani'),
 f('At a meeting of rivers','Kogram lies near the meeting of the Ajay and Kunur rivers, a landscape woven into local accounts of the shrine.','https://adisthan.com/places/maa-mangal-chandika-temple-ujani')],
4:[
 f('The image beneath the water','The image is traditionally kept in a pond and brought out for special worship during the annual festival.','https://www.indica.today/research/conference/sri-rama-and-ramayana-tradition-in-bengal/'),
 f('Songs from the Ramayana','During the Baisakh celebrations, songs from the Ramayana are sung at the temple.','https://www.indica.today/research/conference/sri-rama-and-ramayana-tradition-in-bengal/'),
 f('Hanuman’s journey','A Bengali telling says Hanuman carried the Goddess from the netherworld and left her at Kshirgram.','https://www.indica.today/research/conference/sri-rama-and-ramayana-tradition-in-bengal/')],
5:[
 f('A pond of blue lotuses','Local tradition says Hanuman gathered 108 blue lotuses from the nearby pond for Rama’s worship of Durga.','https://www.hinduscriptures.in/sacred-places/shakti-peethas/maa-phullara'),
 f('A full-moon fair','A fair is held around Magh Purnima, the full moon in the Hindu month of Magh.','https://www.ijfmr.com/papers/2026/6/91726.pdf'),
 f('Two places, one name','Labhpur is one identification of Attahas; another shrine near Ketugram also claims the name.','https://www.degruyterbrill.com/document/doi/10.1515/9783111243979-009/pdf')],
6:[
 f('The hot springs','Bakreshwar’s sacred landscape includes natural hot springs near the temples.','https://uou.ac.in/sites/default/files/slm/BTTM%28N%29-301.pdf'),
 f('A shared sacred landscape','Although the site is known as a Goddess seat, its main temple is dedicated to Shiva.','https://www.degruyterbrill.com/de/document/doi/10.1515/9783111243979-006/html'),
 f('A night of pilgrimage','A large fair brings visitors to Bakreshwar for Maha Shivaratri, the great night of Shiva.','https://www.ijfmr.com/papers/2026/6/91726.pdf')],
7:[
 f('Open to the air','The Nandikeshwari shrine has a rear wall, while its other three sides are open.','https://www.degruyterbrill.com/de/document/doi/10.1515/9783111243979-006/html'),
 f('A sacred rock','The Goddess is worshipped in the form of a rock at the shrine, rather than only through a sculpted figure.','https://www.degruyterbrill.com/de/document/doi/10.1515/9783111243979-006/html'),
 f('A festival beside a chariot procession','Durga Bipattarini Puja is celebrated around the time of the local Jagannath chariot procession.','https://www.degruyterbrill.com/de/document/doi/10.1515/9783111243979-006/html')],
8:[
 f('A hilltop sanctuary','Nalateswari’s temple stands on a small hill above the surrounding town.','https://www.degruyterbrill.com/de/document/doi/10.1515/9783111243979-006/html'),
 f('A face painted on stone','A red-painted rock is adorned with the Goddess’s eyes, nose, tongue, hair and ornaments.','https://www.degruyterbrill.com/document/doi/10.1515/9783111243979-006/pdf'),
 f('A dream of discovery','One local account tells of a devotee who received instructions in a dream to worship the Goddess at this place.','https://www.degruyterbrill.com/de/document/doi/10.1515/9783111243979-006/html')],
9:[
 f('The sacred pool','A pond beside the shrine is central to local worship; devotees connect its waters with the Goddess’s presence.','https://vanamalaarts.org/travelogue/kankaleshwari-shakti-peeta-kankalitala-bolpur-bhirbhum-west-bengal/'),
 f('A riverside seat','The shrine stands beside the Kopai River, near Santiniketan.','https://wbtourism.gov.in/topDestination/details1?id=63d8d4236327ed072c056a2c&template_id=1'),
 f('A fair at year’s end','A fair takes place at Chaitra Sankranti, the close of the Bengali year.','https://www.devalayam.org/temple/kankalitala/')],
10:[
 f('A goddess in Bengali literature','The Goddess of Tamluk appears in Bengali devotional works including the Chandimangal tradition.','https://icad.wb.gov.in/wb-admin/uploads/archive/8048077565111714731841.pdf'),
 f('A layered history','The temple’s origins are told through several legends; accounts do not all agree about its earliest history.','https://icad.wb.gov.in/wb-admin/uploads/archive/8048077565111714731841.pdf'),
 f('A regional style','Studies describe the Bargabhima temple’s architecture as showing Odisha’s temple-building style.','https://ir.vidyasagar.ac.in/bitstream/123456789/5953/17/17_Chapter-8.pdf')],
13:[
 f('A spring in the sanctum','Instead of a human-shaped image, the inner sanctuary centers on a natural rock cleft kept moist by a spring.','https://kamrupmetro.assam.gov.in/tourist-place-detail/218'),
 f('Rebuilt by a royal house','Inscriptions record a sixteenth-century rebuilding on earlier foundations under the Koch rulers.','https://eprints.whiterose.ac.uk/id/eprint/135532/3/Dance%20of%20the%20Deodh%C4%81s%28RoSA2%29.pdf'),
 f('The Debadhani festival','During this festival, devotees known as Debadhanis dance in states of possession associated with local deities.','https://kamakhya.org/articles/about-kamakhya/kamakhya-temple-religious-calendar-events/kamakhya-major-festivals-pujas-rituals/')],
14:[
 f('A banana plant becomes the Goddess','During Durga Puja, a banana plant is dressed and worshipped as the Goddess before being taken to the river.','https://www.ummid.com/news/2011/October/05.10.2011/dessehra_in_meghalay.htm'),
 f('A royal summer capital','Nartiang was a summer center of the Jaintia kingdom, linking the temple to the region’s royal history.','https://www.ummid.com/news/2011/October/05.10.2011/dessehra_in_meghalay.htm'),
 f('More than one living tradition','The festival reflects connections between local Pnar traditions and Hindu worship.','https://doi.org/10.22214/ijraset.2026.84213')],
15:[
 f('The “Little Mother”','The sanctuary contains a smaller image affectionately called Chhoto Ma, or “Little Mother,” alongside the principal image.','https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc2025921643001.pdf'),
 f('The tortoise-shaped seat','The shrine is called Kurma Pith because its base is associated with the shape of a tortoise.','https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc2025921643001.pdf'),
 f('A Diwali gathering','The annual Diwali Mela brings a large gathering to Matabari, as the temple is locally known.','https://ddnews.gov.in/en/pm-modi-inaugurates-redeveloped-524-year-old-tripura-sundari-temple/')],
16:[
 f('Three goddesses together','At Badi Patan Devi, stone images of Mahakali, Mahalakshmi and Mahasaraswati are worshipped together.','https://tourism.bihar.gov.in/en/destinations/patna/badi-patan-devi'),
 f('Two Patan Devi temples','Patna has both Badi (“greater”) and Chhoti (“smaller”) Patan Devi temples, associated with related local traditions.','https://tourism.bihar.gov.in/en/destinations/patna/badi-patan-devi'),
 f('A city of neighboring traditions','Badi Patan Devi stands near Harmandir Sahib, the Sikh shrine at the birthplace of Guru Gobind Singh.','https://tourism.bihar.gov.in/en/destinations/patna/badi-patan-devi')],
17:[
 f('Water carried on foot','During Shravani Mela, pilgrims carry Ganga water from Sultanganj to offer at Baidyanath.','https://tourism.bihar.gov.in/en/experiences/festivals-and-fairs/fairs/shrawani-mela'),
 f('The hunter Baiju','One local legend says a hunter named Baiju rediscovered the sacred Shiva lingam, a symbol of the deity.','https://censusindia.gov.in/nada/index.php/catalog/538/download/1800/DH_2011_2005_PART_A_DCHB_DEOGHAR.pdf'),
 f('A sacred pool before worship','Some pilgrims bathe in the Shivaganga pool at Deoghar before entering the temple.','https://deoghar.nic.in/shrawani-mela/')],
18:[
 f('An unusual two-armed form','Biraja is depicted with two arms, using a spear against the buffalo demon Mahishasura.','https://odishatourism.gov.in/en/places/biraja-temple'),
 f('The Goddess rides a chariot','During the Biraja Ratha Jatra, a ceremonial image travels in a chariot called Singhadhwaja, or lion-bannered.','https://odishatourism.gov.in/en/places/biraja-temple'),
 f('A name for the city','The shrine gave Jajpur the sacred name Biraja Kshetra—the field or place of Biraja.','https://odishamonuments.com/')],
19:[
 f('A cradle, not an image','At Alopi Devi, devotees worship a covered wooden cradle or palanquin rather than a conventional statue.','https://kumbhmela.info/en/locations/prayagraj-kumbh/holy-places/alopi-devi-temple/'),
 f('The vanishing bride','A local story tells of a bride whose palanquin was attacked by robbers; when opened, she had mysteriously disappeared.','https://www.trawell.in/uttar-pradesh/prayagraj/alopi-devi-mandir'),
 f('Threads and first haircuts','Devotees tie sacred threads while praying, and families also bring children for a first-haircut ceremony.','https://kumbhmela.info/en/locations/prayagraj-kumbh/holy-places/alopi-devi-temple/')],
20:[
 f('Two images in one sanctuary','Accounts describe an older image of the Goddess standing behind a newer one within the shrine.','https://sanatana.ekatantra.com/telugu/temple/varanasi-vishalakshi/story'),
 f('A festival of adornment','Kajali Teej is an important local festival at the shrine, observed in the month of Bhadrapada.','https://culturalheritageofvaranasi.com/notable_temples/vishalakshi-temple/'),
 f('A northern shrine with southern links','The entrance includes a small South Indian-style gateway, reflecting connections with devotees from southern India.','https://sanatana.ekatantra.com/temple/varanasi-vishalakshi/story')],
21:[
 f('A temple from 1923','The Katyayani temple associated with this seat was consecrated on the full moon of Magh in 1923.','https://www.katyayanipeeth.org.in/untitled-c8de'),
 f('Cast in eight metals','The temple trust says the principal image was cast in one piece in Kolkata using an eight-metal alloy.','https://www.katyayanipeeth.org.in/untitled-c8de'),
 f('Five forms of worship','The temple brings together five traditions through shrines for the Goddess, Shiva, Vishnu, Ganesha and Surya.','https://www.katyayanipeeth.org.in/untitled-c8de')],
26:[
 f("The five faces of Gayatri","Gayatri is often shown with five faces. One interpretation associates them with the five elements: earth, water, fire, air and space.","https://www.drikpanchang.com/hindu-goddesses/gayatri/goddess-gayatri.html"),
 f("The Gayatri Mantra","This ancient verse from the Rig Veda is addressed to the solar deity Savitr and asks for illumination of the intellect. Many Hindus recite it in daily prayer.","https://iskconeducationalservices.org/HoH/further-information-and-teaching-resources-secondary/fact-sheets/the-gayatri-mantra/"),
 f("The sacred town of Pushkar","Pushkar is known for its sacred lake and an especially prominent temple to Brahma, a deity with comparatively few temples. Gayatri’s hilltop shrine is one proposed identification of Manibandh.","https://www.degruyterbrill.com/document/doi/10.1515/9783111243979-005/pdf")],
28:[
 f('Offerings shaped like horses','Visitors offer miniature horses made of clay or metal, often in fulfillment of a vow.','https://www.incredibleindia.gov.in/en/haryana/kurukshetra/bhadrakali-temple'),
 f('The Pandavas’ promise','Local tradition says the Pandavas worshipped here before the Mahabharata war and offered horses after victory.','https://haryanatourism.gov.in/places_of_interest/bhadrakali-temple/'),
 f('A childhood ceremony','Another local belief connects the site with the first-haircut ceremonies of Krishna and his brother Balarama.','https://www.incredibleindia.gov.in/en/haryana/kurukshetra/bhadrakali-temple')],
29:[
 f('A festival of classical music','The Harballabh Sangeet Sammelan brings vocalists and instrumentalists to the temple precincts.','https://jalandhar.nic.in/culture-heritage/'),
 f('The temple’s sacred pond','The complex takes its name from its sacred pond: talab means a pool or tank.','https://www.incredibleindia.gov.in/en/punjab/jalandhar/devi-talab-temple'),
 f('A Himalayan cave in miniature','A model of the Amarnath cave shrine has been built within the temple grounds.','https://www.jda.gov.in/sites/default/files/documents/Report-Master-Plan-Jalandhar.pdf')],
30:[
 f('The Goddess as flame','At Jwalamukhi, naturally burning flames emerging from rock are worshipped as the Goddess.','https://apnakangra.hp.gov.in/kangra_attractions/jwala-devi-temple/'),
 f('Several sacred flames','Local tradition identifies multiple flames with different forms of the Goddess; accounts commonly count seven or nine.','https://apnakangra.hp.gov.in/kangra_attractions/jwala-devi-temple/'),
 f('Akbar’s parasol','A temple story says the emperor Akbar offered a gold parasol after failing to extinguish the flames. It is told as tradition, not established history.','https://www.himachaltourism.org/jwalamukhi-temple-kangra/')],
31:[
 f('A cave of ice','The proposed identification at Amarnath is a Himalayan cave famous for a naturally formed ice lingam, a symbol of Shiva.','https://divcomkashmir.jk.gov.in/tourist-place/shri-amarnath-ji/'),
 f('A seasonal journey','An annual pilgrimage takes devotees through the mountains to the cave.','https://divcomkashmir.jk.gov.in/tourist-place/shri-amarnath-ji/'),
 f('A place of stories','Local traditions recount the discovery of the cave and connect it with Shiva’s revelation of an immortal secret.','https://divcomkashmir.jk.gov.in/tourist-place/shri-amarnath-ji/')],
34:[
 f('A bee in the forest','At Srisailam—one proposed identification—the Goddess Bhramaramba’s name is associated with a bee.','https://repository.tribal.gov.in/bitstream/123456789/74415/1/APTM_2011_0104_handbook.pdf'),
 f('A Chenchu story','A Chenchu tradition tells of Shiva coming to these hills and marrying a Chenchu woman.','https://censusindia.gov.in/nada/index.php/catalog/30154/download/33335/22180_1961_KUR.pdf'),
 f('A role in procession','Chenchu communities have traditionally served as palanquin bearers for the temple’s deities.','https://repository.tribal.gov.in/bitstream/123456789/74005/1/APTM_1995_0042_report.pdf')],
35:[
 f('Three deities in one shrine','At Suchindram’s Thanumalayan temple, a proposed identification of this seat, one sacred form brings together Shiva, Vishnu and Brahma.','https://www.tamilnadutourism.com/attractions/temples/suchindram-thanumalayan-temple-kanyakumari'),
 f('Stone that makes music','Four tall stone pillars are known as musical pillars because they produce different notes when tapped.','https://www.tamilnadutourism.com/attractions/temples/suchindram-thanumalayan-temple-kanyakumari'),
 f('A towering Hanuman','The temple complex also contains a monumental Hanuman figure carved from a single block of stone.','https://www.tamilnadutourism.com/attractions/temples/suchindram-thanumalayan-temple-kanyakumari')],
36:[
 f('A goddess by the sea','At Kanyakumari, the temple stands near the meeting of the Arabian Sea, the Bay of Bengal and the Indian Ocean.','https://www.prod.incredibleindia.gov.in/content/incredible-india-v2/en/destinations/kanyakumari/kanyakumari-temple.html'),
 f('The shining nose jewel','A local legend says the Goddess’s brilliant nose ornament once looked like a beacon to a sailor.','https://www.incredibleindia.gov.in/en/tamil-nadu/kanniyakumari/kumari-amman-temple'),
 f('A story of an unfulfilled wedding','Tradition tells that the Goddess performed penance here seeking marriage to Shiva.','https://www.prod.incredibleindia.gov.in/content/incredible-india-v2/en/destinations/kanyakumari/kanyakumari-temple.html')],
37:[
 f('A cave in a national park','Hinglaj’s cave shrine lies within the Hingol landscape in Balochistan, Pakistan.','https://doam.gov.pk/public/heritage-sites/804'),
 f('A passage of renewal','Pilgrims pass through the cave’s narrow openings; the journey is understood by some as a symbolic rebirth.','https://doam.gov.pk/public/heritage-sites/804'),
 f('A stop at mud volcanoes','The sacred Chandragup mud volcanoes are a traditional stop on the pilgrimage to Hinglaj.','https://doam.gov.pk/public/heritage-sites/804')],
39:[
 f('A local name for the shrine','The Shikarpur shrine associated with Sugandha is locally known as Tarabari, the temple of Ugratara.','https://ekamevadvitiyam.com/en/tirtha/sugandha'),
 f('A river’s fragrant name','The river’s name, Sugandha, means “fragrant” and is part of the site’s local sacred geography.','https://ekamevadvitiyam.com/en/tirtha/sugandha'),
 f('A shrine across the river region','The associated Shiva shrine is identified at Ponabalia, rather than inside the Shikarpur temple itself.','https://ekamevadvitiyam.com/en/tirtha/sugandha')],
40:[
 f('A hilltop pilgrimage','At Sitakunda, the pilgrimage landscape includes the Bhavani shrine and the Chandranath Shiva temple on the hill.','https://sanatana.ekatantra.com/deities/bhavani-of-chattal'),
 f('A gathering on Shiva’s night','The Shiv Chaturdashi fair brings pilgrims to Chandranath Hill in Bangladesh.','https://beautifulbangladesh.gov.bd/event/173'),
 f('Springs on the journey','Pilgrims also visit Sitakunda’s springs as part of the sacred hill landscape.','https://sanatana.ekatantra.com/deities/bhavani-of-chattal')],
41:[
 f('The hundred-door story','Local tradition credits a devotee named Anari with building an earlier temple said to have had one hundred doors.','https://mandir.bd/en/mandirs/jeshoreswari-kali-temple-satkhira'),
 f('A royal connection','Accounts link later restoration of the temple with Pratapaditya, a ruler of the Jessore region.','https://mandir.bd/en/mandirs/jeshoreswari-kali-temple-satkhira'),
 f('A fair for Kali Puja','Kali Puja is associated with an annual gathering and fair at the temple.','https://ekamevadvitiyam.com/en/tirtha/jashoreshwari')],
42:[
 f('The bangle seller','A local legend tells of a girl who bought conch-shell bangles from a passing seller and asked him to collect payment from a queen.','https://bhabanipur.org/english/index.htm'),
 f('The pond reveals a presence','The story says the Goddess raised her bangled wrists from the pond; it became known as Shakha Pukur, the pond of conch bangles.','https://bhabanipur.org/english/index.htm'),
 f('A complex of shrines','The walled complex includes several Shiva shrines as well as the principal Goddess temple.','https://aroundus.com/p/6024250-bhabanipur-shaktipith')],
44:[
 f('Water beneath the sanctuary','The Goddess is worshipped through a spring-fed sacred depression, rather than a human-shaped image.','https://www.sanatanaaradhana.com/en/shaktipeeth/shri-ghumeshwari-shaktipeeth/'),
 f('A ceremonial vessel','A sacred vessel, or kalash, covers the water at the center of worship.','https://ntb.gov.np/pashupatinath/'),
 f('A festival connection','A 1970s account describes a representation of the Goddess being carried from Kathmandu’s Taleju temple for her festival.','https://pahar.in/pahar/Books%20and%20Articles/Nepal/1977%20The%20Festivals%20of%20Nepal%20by%20Anderson%20s.pdf')],
45:[
 f('108 streams of water','At Muktinath, a proposed identification, pilgrims bathe beneath 108 sacred water spouts.','https://ntb.gov.np/muktinath--mustang'),
 f('Fire beside water','A nearby shrine is known for an eternal blue flame, part of the site’s unusual sacred landscape.','https://ntb.gov.np/muktinath--mustang'),
 f('Shared devotion','Muktinath is important to both Hindu and Buddhist communities; Buddhist nuns and Brahmin priests both worship there.','https://ntb.gov.np/muktinath--mustang')],
47:[
 f('A lake rather than a temple','At Manasarovar, the lake itself is the focus of pilgrimage; this identification is not centered on a conventional temple building.','https://adisthan.com/places/lake-manasarovar'),
 f('A shared sacred landscape','The lake and nearby Mount Kailash are sacred to Hindu, Buddhist, Jain and Bon traditions, each with distinct meanings.','https://apnews.com/article/259253eafa9dd331ec71033296da7c36'),
 f('Water carried home','Some pilgrims bathe or make offerings at the shore and carry lake water home.','https://adisthan.com/places/lake-manasarovar')],
48:[
 f('An island sanctuary','One identification of Indrakshi is at the Nagapooshani Amman temple on Nainativu island, off the Jaffna peninsula.','https://www.jcic-heritage.jp/wp-content/uploads/2022/12/2014Report_SriLanka_en.pdf'),
 f('A serpent and a flower','A local story tells of a serpent carrying a flower toward the island, a sign linked to the founding of the shrine.','https://noolaham.net/project/681/68097/68097.pdf'),
 f('A long annual festival','The temple’s annual Mahotsavam brings devotees to the island for a series of celebrations.','https://www.tamilguardian.com/node/955128')],
2:[
 f('Two shrines, one tradition','A scholarly survey records both Bahula in Ketugram and Bahulakshi at nearby Moraghat as proposed identifications.','https://www.degruyterbrill.com/document/doi/10.1515/9783111243979-009/pdf'),
 f('A neighboring shrine','At the Ketugram temple, a separate shrine to Bhairava stands nearby.','https://www.devalayam.org/temple/bahula-ketugram/'),
 f('An autumn celebration','Durga Puja is among the important festivals at the Ketugram shrine.','https://www.devalayam.org/temple/bahula-ketugram/')],
11:[
 f('The three streams','Trisrota is understood as “three streams,” a name associated with the Teesta River.','https://kaalpanchang.com/devi/trisrota'),
 f('More than one claimant','A scholarly survey records competing claims at Bodaganj, Jalpeshwar, Satkura and Salbari in northern West Bengal.','https://www.degruyterbrill.com/de/document/doi/10.1515/9783111243979-005/html'),
 f('The bee goddess','Bhramari means the bee goddess; a Goddess legend associates her with a swarm of bees that defeats a demon.','https://kaalpanchang.com/devi/trisrota')],
12:[
 f("The Goddess as Kumari","Kumari means a young girl. In Kumari Puja, some communities honor young girls as living embodiments of divine feminine power; this is a broader tradition, not a claim about rituals at Ratnavali.","https://rubinmuseum.org/collection/c2006-44-1/"),
 f("A disputed sacred location","Two Kali temples near Khanakul in West Bengal—at Ghanteshwar and Anandamayi—both claim the Ratnavali association; the exact identification remains debated.","https://www.degruyterbrill.com/de/document/doi/10.1515/9783111243979-005/html"),
 f("The Goddess and Shiva","In this Peetha tradition, Kumari is paired with Shiva as Bhairava, the guardian form associated with a Goddess seat. Names differ across traditions.","https://www.degruyterbrill.com/document/doi/10.1515/9783111243979-009/pdf")],
22:[
 f('Two hills, two claims','Scholarly listings identify Ramgiri with shrines in Chitrakoot and with the Sharada temple in Maihar; neither claim is universally settled.','https://www.degruyterbrill.com/document/doi/10.1515/9783111243979-009/pdf'),
 f('Names that shift','Devotional accounts identify the goddess as Shivani, while some connect the seat with Sharada; these names are not identical in every tradition.','https://www.yatrabeyond.com/tirath/ramgiri-chitrakoot'),
 f('A warrior’s devotion','At Maihar’s Sharada temple, one proposed Ramgiri site, local tradition says the warrior Alha still comes to worship the Goddess before the priests.','https://chitrakoot.nic.in/chitrakoot_tourism-2/')],
23:[
 f('Several Ujjain traditions','Garh Kalika is proposed as the Bhairava Parvat seat associated with Avanti. Harsiddhi is associated with a related Ujjayini entry, which some lists distinguish from it.','https://www.degruyterbrill.com/de/document/doi/10.1515/9783111243979-005/html'),
 f('A Bengali claimant','The Mangalchandi temple at Kogram, West Bengal, claims the related Ujjayini association, which differs in its Goddess and body-part names from Bhairava Parvat.','https://www.degruyterbrill.com/document/doi/10.1515/9783111243979-009/pdf'),
 f('A festival of lamps','At Harsiddhi, tall lamp pillars are illuminated for Navratri, the festival of the Goddess.','https://ujjain.nic.in/en/tourist-place/harsiddhi/')],
24:[
 f('Two river names','Some lists call the seat Narmada, while others use Shona; the texts and modern identifications do not always agree.','https://www.degruyterbrill.com/document/doi/10.1515/9783111243979-009/pdf'),
 f('A river’s birthplace','One proposed location is the Narmada’s source at Amarkantak, where a temple complex surrounds the sacred pool.','https://www.mptourism.com/pdf/Amarkantak/AMARKANTAK%20destination%20brochure.PDF'),
 f('Different sources','The Narmada and the Sone rise in the Amarkantak region, but their source sites are distinct.','https://www.mptourism.com/pdf/Amarkantak/AMARKANTAK%20destination%20brochure.PDF')],
25:[
 f("The fierce Goddess Kali","Kali’s fearsome appearance expresses divine power that destroys evil and the illusions that obscure wisdom. Her fierce form is also revered as protective.","https://asia.si.edu/whats-on/exhibitions/wisdom-of-the-goddess/"),
 f("The sacred landscape of Amarkantak","Amarkantak is a revered pilgrimage center and one proposed location of Kalmadhav. Other locations have been suggested, so this identification remains uncertain.","https://www.degruyterbrill.com/document/doi/10.1515/9783111243979-009/pdf"),
 f("The origins of sacred rivers","The Narmada and Son rivers both rise in the Amarkantak region, at distinct source sites.","https://anuppur.nic.in/en/places-of-interest/")],
27:[
 f("The Pandavas’ hidden identities","In the Mahabharata tradition, the Pandavas spend the final year of their exile in disguise at King Virata’s court. Bairat is one proposed location of the Virat Peetha.","https://sanatanshala.com/en/temples/ambika-shakti-peetha-viratnagar"),
 f("The Goddess Ambika","Ambika, a name meaning “mother,” is revered as a nurturing and protective form of the Goddess.","https://www.wisdomlib.org/uploads/ocr/essays/devi/05-chapter-2.pdf"),
 f("An ancient historical landscape","Archaeological remains at Bairat include Buddhist monuments and inscriptions associated with Emperor Ashoka, independently of its proposed Peetha identification.","https://pmml.nic.in/downloadSeries/342")],
32:[
 f("The meeting of three rivers","At Prabhas Patan, devotees honor Triveni Sangam as the meeting of the Hiran, Kapila and Saraswati rivers. Some traditions associate the Chandrabhaga seat with this confluence.","https://sanatanshala.com/en/temples/chandrabhaga-shakti-peetha-prabhas"),
 f("Krishna’s earthly departure","Hindu tradition connects the Prabhas region, including Bhalka Tirth and Dehotsarg, with the final events of Krishna’s life on earth.","https://girsomnath.nic.in/tourist-place/bhalka-tirtha/"),
 f("A landscape shared by Shiva and Shakti","The proposed Chandrabhaga shrine near Triveni Sangam belongs to the wider pilgrimage landscape of Somnath, a renowned Shiva Jyotirlinga.","https://sanatanshala.com/en/temples/chandrabhaga-shakti-peetha-prabhas")],
33:[
 f("The Goddess of bees","In the Devi Bhagavata Purana, Bhramari sends swarms of bees and hornets against the demon Aruna, overcoming him and protecting the gods.","https://www.wisdomlib.org/hinduism/book/devi-bhagavata-purana/d/doc57377.html"),
 f("A forest in the Ramayana","The Ramayana associates Janasthana with the forest region where Rama, Sita and Lakshmana spent part of their exile; Nashik’s Panchavati is linked with that memory.","https://maharashtratourism.gov.in/districts/nashik/"),
 f("The sacred Godavari","The Godavari flows through Nashik, a major pilgrimage center where devotees gather for rituals and the Kumbh Mela. The exact Janasthan Peetha shrine remains disputed.","https://maharashtratourism.gov.in/districts/nashik/")],
38:[
 f('A name with competing readings','Some lists place this seat near Karachi; others associate the name Karavira with Kolhapur in India. The identification is disputed.','https://darshya.online/shakti-peeth/shivaharkaray-pakistan'),
 f('Mahishamardini','The Goddess’s name means “slayer of the buffalo demon,” recalling a celebrated Goddess myth.','https://www.britannica.com/topic/Durga'),
 f('A second sacred tradition','Kolhapur’s Mahalakshmi temple, one proposed identification of Karavira, also belongs to Maharashtra’s separate tradition of three and a half Goddess seats.','https://www.degruyterbrill.com/document/doi/10.1515/9783111243979-005/pdf')],
43:[
 f("The deeper meaning of Mahalakshmi","Mahalakshmi is associated with auspiciousness and prosperity; her blessings can be understood to include well-being beyond material wealth.","https://asia.si.edu/whats-on/exhibitions/wisdom-of-the-goddess/"),
 f("Shakti worship in Bangladesh","The Sylhet region has long-standing traditions of Goddess worship. The Mahalakshmi Bhairavi shrine in Jainpur is associated with the eastern Shri Shail tradition.","https://bdhindu.org/en/docs/heritage/shaktipeeth/bangladesh/sylhet-srishaila/"),
 f("Two similarly named places","The Shri Shail tradition near Sylhet is distinct from Srisailam in Andhra Pradesh, where Bhramaramba is worshipped. Similar names can lead lists to conflate them.","https://kaalpanchang.com/devi/mahalakshmi-sylhet")],
46:[
 f('A region across borders','Mithila is a cultural region extending across present-day Nepal and India, rather than one unambiguous temple address.','https://omjaishakti.com/shakti-peethas/'),
 f('Different places of devotion','A scholarly survey records Ugratara in Bihar and Janakpur in Nepal as competing identifications.','https://www.degruyterbrill.com/de/document/doi/10.1515/9783111243979-005/html'),
 f('Three goddesses at Mahishi','At Ugratara in Mahishi, one proposed Mithila shrine, the central Goddess is accompanied by Ekajata and Nil Saraswati.','https://www.incredibleindia.gov.in/en/festivals-and-events/bihar/shri-ugratara-sanskritik-mahotsav')],
49:[
 f("A Peetha without a confirmed location","Karnat appears in some traditional lists of the sacred seats, but its exact modern location has not been securely identified.","https://www.tantravidya.in/shakti-peetha-list"),
 f("The victorious Goddess","Jayadurga means “victorious Durga,” a name invoking the Goddess’s victory and protective power.","https://www.britannica.com/topic/Durga"),
 f("Sacred geography preserved in texts","Different manuscripts preserve varying names: some give Karnata where another reading gives Kalighata. Such variations help explain why modern lists disagree.","https://www.degruyterbrill.com/document/doi/10.1515/9783111243979-004/pdf")],
50:[
 f("The boar-headed Goddess","Varahi’s boar head links her to Varaha, Vishnu’s boar form. In that myth, Varaha rescues the earth, an association that can also evoke protection.","https://searchcollection.asianart.org/objects/11153/the-hindu-deity-varahi"),
 f("One of the seven divine mothers","Varahi is one of the Saptamatrikas, a group of seven mother goddesses whose forms are linked with the powers of major deities.","https://nationalmuseumindia.gov.in/uploads/collections/1611221928_Saptamatrika.pdf"),
 f("A Tantric protector","In Sri Vidya traditions, Varahi is revered as Dandanayaki, a commander of the Goddess Lalita’s forces and a protective deity.","https://sriaadhivarahi.org/temple/deities/aadhi-varahi-amman")],
};
