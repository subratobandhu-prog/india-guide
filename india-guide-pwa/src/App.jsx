import { useState, useMemo, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const PLACES = [
  { region:"North India", state:"Rajasthan", city:"Jaipur", food:["Dal Baati Churma","Ghewar","Pyaaz Kachori","Laal Maas","Mirchi Bada"], famous:"Pink City · Rajput heritage · gem & jewelry trade", attractions:["Amber Fort","Hawa Mahal","City Palace","Jantar Mantar (UNESCO)","Nahargarh Fort"], culture:["Teej Festival","Gangaur","Block printing","Blue pottery","Kathputli puppetry"], note:"UNESCO World Heritage City. Largest pink sandstone old city in India." },
  { region:"North India", state:"Rajasthan", city:"Jodhpur", food:["Makhaniya Lassi","Mirchi Vada","Mawa Kachori","Pyaaz Kachori"], famous:"Blue City · Marwar heritage · Mehrangarh Fort", attractions:["Mehrangarh Fort","Umaid Bhawan Palace","Jaswant Thada","Ghanta Ghar"], culture:["Marwar Festival","Bandhani textiles","Leheriya fabric"], note:"Famous for blue-painted old city. Mehrangarh is among India's most impressive forts." },
  { region:"North India", state:"Rajasthan", city:"Udaipur", food:["Dal Baati Churma","Kachori","Gatte ki Sabzi","Malpua"], famous:"City of Lakes · Venice of the East · Mewar dynasty", attractions:["Lake Pichola","City Palace","Jag Mandir","Lake Palace Hotel","Sajjangarh"], culture:["Shilpgram craft village","Nathdwara temple","Mewar Festival"], note:"Most photographed city in Rajasthan." },
  { region:"North India", state:"Rajasthan", city:"Jaisalmer", food:["Ker Sangri","Dal Baati","Khichda"], famous:"Golden City · Living fort · Thar Desert gateway", attractions:["Jaisalmer Fort (UNESCO)","Sam Sand Dunes","Patwon Ki Haveli","Gadsisar Lake"], culture:["Desert Festival","Rajasthani folk dance","Camel safari"], note:"Jaisalmer Fort is one of very few living forts in the world." },
  { region:"North India", state:"Rajasthan", city:"Pushkar", food:["Malpua","Rabri","Lassi"], famous:"Only Brahma temple in world · Camel fair", attractions:["Brahma Temple","Pushkar Lake","Savitri Temple"], culture:["Pushkar Camel Fair (world's largest)","Ghats rituals"], note:"Pushkar Lake has 52 bathing ghats. Camel fair draws 200,000+ visitors." },
  { region:"North India", state:"Rajasthan", city:"Bikaner", food:["Bikaner Bhujia (GI tag)","Bikaneri Papad","Gajak","Khasta Kachori"], famous:"Bikaner Bhujia snack capital · Junagarh Fort", attractions:["Junagarh Fort","Karni Mata Temple (rat temple)","Camel Research Centre"], culture:["Bikaner Camel Festival","Marwari trading legacy"], note:"Haldiram's originated from Bikaner. Bhujia has GI tag." },
  { region:"North India", state:"Uttar Pradesh", city:"Agra", food:["Petha (GI tag)","Bedai","Jalebi","Mughlai Biryani","Dalmoth"], famous:"Taj Mahal · Mughal Empire capital · leather industry", attractions:["Taj Mahal (UNESCO)","Agra Fort (UNESCO)","Fatehpur Sikri (UNESCO)","Itmad-ud-Daulah"], culture:["Taj Mahotsav","Marble inlay (Pietra Dura)","Zari embroidery"], note:"Petha sweet is uniquely Agra — available nowhere else in this form." },
  { region:"North India", state:"Uttar Pradesh", city:"Varanasi", food:["Banarasi Paan","Tamatar Chaat","Kachori Sabzi","Thandai","Malaiyyo (winter)","Rabri"], famous:"Oldest living city in world · Holiest Hindu city · Ganga Ghats", attractions:["Dashashwamedh Ghat","Manikarnika Ghat","Kashi Vishwanath Temple","Sarnath"], culture:["Ganga Aarti (daily)","Dev Deepawali","Banarasi silk (GI tag)","Varanasi Gharana music"], note:"Varanasi is simultaneously a working cremation city and living university of Hindu philosophy." },
  { region:"North India", state:"Uttar Pradesh", city:"Lucknow", food:["Tunday Kebab (galouti)","Lucknawi Biryani","Sheermal","Nihari","Kulfi","Makkhan Malai"], famous:"City of Nawabs · Awadhi cuisine · Chikankari embroidery", attractions:["Bara Imambara","Chota Imambara","Rumi Darwaza","Hazratganj"], culture:["Chikankari embroidery (GI tag)","Nawabi culture","Urdu poetry"], note:"Awadhi dum cooking invented in Lucknow. Tunday Kebab shop is 100+ years old." },
  { region:"North India", state:"Uttar Pradesh", city:"Mathura & Vrindavan", food:["Pedha (GI tag)","Rabri","Puri Sabzi"], famous:"Birthplace of Lord Krishna · Vaishnava pilgrimage circuit", attractions:["Krishna Janmabhoomi","Dwarkadheesh Temple","Banke Bihari Temple","ISKCON Vrindavan"], culture:["Lathmar Holi","Janmashtami","Braj Bhumi folk tradition"], note:"Barsana's Lathmar Holi (women beat men with sticks) is globally famous." },
  { region:"North India", state:"Uttar Pradesh", city:"Prayagraj", food:["Allahabad Chaat","Litti Chokha","Tehri"], famous:"Triveni Sangam · Kumbh Mela · colonial city", attractions:["Triveni Sangam","Allahabad Fort","Anand Bhawan","Khusrau Bagh"], culture:["Kumbh Mela (world's largest gathering)","Magh Mela (annual)"], note:"2019 Kumbh Mela drew ~240 million visitors over 49 days." },
  { region:"North India", state:"Uttar Pradesh", city:"Ayodhya", food:["Puri Sabzi","Kheer","Laddoo"], famous:"Birthplace of Lord Ram · Ram Mandir (2024)", attractions:["Ram Mandir (opened 2024)","Hanuman Garhi","Saryu River ghats"], culture:["Ram Navami","Deepotsav (3 million diyas)"], note:"Ram Mandir consecrated January 2024. Major tourism development underway." },
  { region:"North India", state:"Uttarakhand", city:"Rishikesh", food:["Choila","Singori","Rhododendron juice"], famous:"Yoga capital of world · Adventure sports · Beatles ashram", attractions:["Lakshman Jhula","Ram Jhula","Beatles Ashram","Triveni Ghat"], culture:["International Yoga Festival (March)","White water rafting","Bungee jumping"], note:"The Beatles visited in 1968. World's highest concentration of yoga ashrams." },
  { region:"North India", state:"Uttarakhand", city:"Haridwar", food:["Aloo Puri","Chhola Bhatura","Rabri","Khasta Kachori"], famous:"Har ki Pauri · Gateway to Char Dham · Ganga Aarti", attractions:["Har ki Pauri","Chandi Devi Temple","Mansa Devi Temple"], culture:["Ganga Aarti (daily, massive scale)","Kumbh Mela"], note:"Where Ganga first enters the plains from Himalayas." },
  { region:"North India", state:"Uttarakhand", city:"Kedarnath & Badrinath", food:["Prasad kheer","Simple Pahadi food"], famous:"Two of Char Dham · Highest Jyotirlinga (Kedarnath)", attractions:["Kedarnath Temple (3,583m)","Badrinath Temple","Valley of Flowers (UNESCO)","Hemkund Sahib"], culture:["Char Dham Yatra"], note:"Kedarnath devastated in 2013 floods. Rebuilt and now among India's most-visited pilgrimages." },
  { region:"North India", state:"Himachal Pradesh", city:"Manali", food:["Sidu","Trout curry","Chha Gosht"], famous:"Adventure sports hub · Himalayan gateway · Rohtang Pass", attractions:["Rohtang Pass","Solang Valley","Hadimba Temple","Old Manali"], culture:["Kullu Dussehra (largest in HP)","Tibetan Buddhist monasteries"], note:"Rohtang now connected via Atal Tunnel." },
  { region:"North India", state:"Himachal Pradesh", city:"Dharamshala / McLeod Ganj", food:["Thukpa","Momos","Tsampa","Butter tea"], famous:"Tibetan Govt-in-Exile · Dalai Lama's residence · Little Lhasa", attractions:["Namgyal Monastery","Tsuglagkhang Temple","Dharamshala Cricket Stadium"], culture:["Tibetan Buddhist culture","Losar","Tibetan Institute of Performing Arts"], note:"Dalai Lama has lived here since 1960. 10,000+ Tibetan refugees." },
  { region:"North India", state:"Himachal Pradesh", city:"Spiti Valley", food:["Tsampa","Butter tea","Yak cheese","Thukpa"], famous:"Cold desert · Buddhist monasteries · Off-road circuit", attractions:["Key Monastery","Tabo Monastery (1,000+ years old)","Chandratal Lake","Hikkim (world's highest post office)"], culture:["Tibetan Buddhist culture","Losar"], note:"One of world's most isolated valleys. Tabo = Ajanta of the Himalayas." },
  { region:"North India", state:"Punjab", city:"Amritsar", food:["Amritsari Kulcha","Amritsari Fish Fry","Makki di Roti + Sarson da Saag","Lassi","Jalebi"], famous:"Golden Temple · Holiest Sikh site · Jallianwala Bagh", attractions:["Golden Temple (Harmandir Sahib)","Jallianwala Bagh","Wagah Border Ceremony","Partition Museum"], culture:["Lohri","Baisakhi (Sikh New Year)","Langar tradition","Bhangra","Giddha"], note:"Golden Temple serves langar to 100,000+ people daily — world's largest free kitchen." },
  { region:"North India", state:"Delhi", city:"Old Delhi / New Delhi", food:["Chole Bhature","Butter Chicken (Moti Mahal origin)","Dahi Bhalle","Paranthe Wali Gali food","Nihari","Kebabs","Chaat"], famous:"National capital · Mughal & colonial heritage · Political center · Street food capital", attractions:["Red Fort (UNESCO)","Qutub Minar (UNESCO)","Humayun's Tomb (UNESCO)","India Gate","Jama Masjid","Chandni Chowk"], culture:["Republic Day Parade","Qawwali at Nizamuddin","Surajkund Crafts Mela","Dilli Haat"], note:"Butter Chicken reportedly invented at Moti Mahal, Daryaganj, ~1950s." },
  { region:"South India", state:"Tamil Nadu", city:"Chennai", food:["Filter Coffee","Idli Sambar","Dosa (many varieties)","Chettinad Chicken","Rasam","Pongal"], famous:"Detroit of India · Dravidian culture · Classical arts · IT hub", attractions:["Marina Beach (world's 2nd longest urban beach)","Kapaleeshwarar Temple","Fort St. George","DakshinaChitra"], culture:["Bharatanatyam","Carnatic music","Chennai Music Season (Dec-Jan)","Pongal","Kolam tradition"], note:"Chennai Music Season: 2,000+ concerts over 6 weeks. Marina Beach: 13 km long." },
  { region:"South India", state:"Tamil Nadu", city:"Madurai", food:["Madurai Kari Dosa","Jigarthanda","Parotta Salna","Kola Urundai"], famous:"Temple city · Meenakshi Amman Temple · Continuously inhabited 2,500+ years", attractions:["Meenakshi Amman Temple","Thirumalai Nayakkar Palace","Gandhi Memorial Museum"], culture:["Chithirai Festival","Jallikattu","Karagattam dance"], note:"Meenakshi Temple: 14 gopurams, 33,000+ sculptures." },
  { region:"South India", state:"Tamil Nadu", city:"Thanjavur", food:["Thanjavur Ponni Rice","Tamarind-heavy Brahmin cuisine"], famous:"Chola Empire capital · Brihadeeswarar Temple · Classical arts hub", attractions:["Brihadeeswarar Temple (UNESCO)","Thanjavur Royal Palace","Saraswathi Mahal Library"], culture:["Tanjore painting (GI tag)","Bharatanatyam (Tanjore Quartet)","Carnatic veena tradition"], note:"Brihadeeswarar Temple built 1010 CE — greatest Chola architecture." },
  { region:"South India", state:"Tamil Nadu", city:"Chettinad", food:["Chettinad Chicken Curry","Kuzhi Paniyaram","Kavuni Arisi","Chettinad Biryani"], famous:"Merchant mansions · Most sophisticated South Indian cuisine · Antique trading", attractions:["Chettinad Mansions (Kanadukathan)","Karaikudi antique bazaar","Athangudi tile workshops"], culture:["Nagarathar merchant heritage","Athangudi flooring","Kandangi saree (GI tag)"], note:"Uses unique spices: kalpasi, marathi mokku, star anise." },
  { region:"South India", state:"Tamil Nadu", city:"Ooty", food:["Ooty Varkey","Homemade chocolate","Eucalyptus oil"], famous:"Queen of Hill Stations · Nilgiri Hills · UNESCO Mountain Railway", attractions:["Nilgiri Mountain Railway (UNESCO)","Botanical Gardens","Doddabetta Peak","Pykara Lake"], culture:["Nilgiri Toda tribe culture (UNESCO)","Tea estate visits"], note:"Toda tribe embroidery is UNESCO Intangible Cultural Heritage." },
  { region:"South India", state:"Kerala", city:"Thiruvananthapuram", food:["Kerala Sadya","Puttu Kadala Curry","Appam + Stew","Kerala Prawn Curry","Avial"], famous:"Padmanabhaswamy Temple (world's richest) · State capital · IT hub", attractions:["Padmanabhaswamy Temple","Napier Museum","Kovalam Beach","Agasthyamalai Biosphere"], culture:["Onam","Kathakali","Attukal Pongala (Guinness: largest female gathering)"], note:"Temple vaults reportedly hold assets worth ₹1 lakh crore+. Two vaults remain unopened." },
  { region:"South India", state:"Kerala", city:"Kochi", food:["Karimeen Pollichathu","Prawn Moilee","Duck Roast","Kappa Biriyani","Beef Fry"], famous:"Queen of Arabian Sea · Historic spice port · Jewish, Portuguese, Dutch, British heritage", attractions:["Fort Kochi Chinese Fishing Nets","Mattancherry Palace","Paradesi Synagogue","Marine Drive"], culture:["Kochi-Muziris Biennale (Asia's largest art festival)","Nehru Trophy Snake Boat Races","Koodiyattam (UNESCO)"], note:"Asia's oldest synagogue (1568). Biennale launched 2012." },
  { region:"South India", state:"Kerala", city:"Alleppey", food:["Karimeen Pollichathu","Crab Curry","Meen Pattichathu"], famous:"Venice of the East · Houseboat capital · Backwaters", attractions:["Vembanad Lake","Nehru Trophy Boat Race venue","Alappuzha Beach"], culture:["Nehru Trophy Snake Boat Race (August)","Houseboat tourism"], note:"Kerala backwaters span 900 km." },
  { region:"South India", state:"Kerala", city:"Munnar", food:["Wild pepper dishes","Kerala Sadya","Homemade tea"], famous:"Tea plantation landscape · Neelakurinji flower · Hill station", attractions:["Eravikulam National Park","Tea Museum","Mattupetty Dam","Anamudi Peak (South India's highest)"], culture:["Tea plantation culture","Neelakurinji festival (next bloom: 2030)"], note:"Protects the critically endangered Nilgiri Tahr." },
  { region:"South India", state:"Kerala", city:"Thrissur", food:["Kerala Sadya","Unniyappam","Ela Ada"], famous:"Cultural capital of Kerala · Thrissur Pooram", attractions:["Vadakkumnathan Temple","Thrissur Pooram grounds"], culture:["Thrissur Pooram (30+ elephants, Panchavadyam)","Mohiniyattam dance"], note:"Mother of all Kerala temple festivals." },
  { region:"South India", state:"Karnataka", city:"Bengaluru", food:["Masala Dosa (MTR origin)","Filter Coffee","Benne Dose","Ragi Mudde","Khara Bath"], famous:"Silicon Valley of India · Startup ecosystem · IT capital · Pleasant climate", attractions:["Lalbagh Botanical Garden","Cubbon Park","Tipu Sultan's Summer Palace","Vidhana Soudha"], culture:["Ugadi","Rajyotsava","Yakshagana theatre","Carnatic music"], note:"MTR credited with inventing Masala Dosa as served today." },
  { region:"South India", state:"Karnataka", city:"Mysuru", food:["Mysore Pak (GI tag)","Mysore Masala Dosa","Mosaranna","Mysore Bondas"], famous:"City of Palaces · Silk · Sandalwood · Yoga · Dasara", attractions:["Mysore Palace","Chamundeshwari Temple","Brindavan Gardens","Ranganathittu","Mysore Zoo"], culture:["Dasara (10-day royal procession)","Mysore silk (GI tag)","Sandalwood oil (GI tag)","Ashtanga yoga origin"], note:"Mysore Pak invented in Mysore Palace kitchens ~1935." },
  { region:"South India", state:"Karnataka", city:"Hampi", food:["Bisi Bele Bath","Karnataka thali"], famous:"Vijayanagara Empire capital ruins · UNESCO World Heritage", attractions:["Virupaksha Temple","Vittala Temple (musical pillars)","Stone Chariot","Lotus Mahal"], culture:["Hampi Utsav","Vijayanagara architectural tradition"], note:"Musical pillars produce different notes when struck." },
  { region:"South India", state:"Karnataka", city:"Coorg", food:["Pandi Curry (Coorg pork)","Kadambuttu","Akki Roti","Coorg honey"], famous:"Scotland of India · Coffee & pepper · Kodava warrior community", attractions:["Abbey Falls","Dubare Elephant Camp","Nagarhole National Park","Talacauvery (source of Cauvery)"], culture:["Kodava Hafle festival","Kail Poddu","Kodava martial arts"], note:"Produces 30% of India's coffee." },
  { region:"South India", state:"Telangana", city:"Hyderabad", food:["Hyderabadi Dum Biryani (GI tag)","Haleem (GI tag)","Double ka Meetha","Irani Chai","Osmania Biscuits","Mirchi ka Salan"], famous:"City of Nizams · Biryani capital · Pearl trading · Cyberabad IT hub", attractions:["Charminar","Golconda Fort","Qutb Shahi Tombs","Hussain Sagar","Salar Jung Museum","Ramoji Film City"], culture:["Bonalu festival","Bathukamma","Nawabi Deccan culture","Irani café culture"], note:"Biryani and Haleem both have GI tags. Golconda was world's diamond capital." },
  { region:"South India", state:"Andhra Pradesh", city:"Tirupati", food:["Tirupati Laddu (GI tag)","Pesarattu","Punugulu"], famous:"Tirumala Venkateswara Temple — world's wealthiest & most-visited religious site", attractions:["Venkateswara Temple (Tirumala)","Padmavathi Ammavari Temple","Silathoranam"], culture:["Brahmotsavam festival","Hair offering tradition","Tirumala laddu prasadam"], note:"50,000+ devotees daily. Revenues exceed any other religious institution globally." },
  { region:"West India", state:"Maharashtra", city:"Mumbai", food:["Vada Pav","Pav Bhaji","Bhel Puri","Misal Pav","Bombay Duck fry","Malvani seafood"], famous:"Financial capital · Bollywood · Colonial heritage · Most cosmopolitan city", attractions:["Gateway of India","Marine Drive","Elephanta Caves (UNESCO)","CST (UNESCO)","Dharavi","Juhu Beach"], culture:["Ganesh Chaturthi (biggest in India)","Koli fishing heritage","Bollywood","Dabbawalas (Harvard case study)"], note:"Ganesh Chaturthi: 150,000+ idol immersions. Dabbawalas: 200,000 meals/day near-zero error." },
  { region:"West India", state:"Maharashtra", city:"Pune", food:["Misal Pav","Mastani (thick milkshake)","Puran Poli","Sabudana Khichdi"], famous:"Oxford of the East · Peshwa Maratha capital · IT hub · Young city", attractions:["Shaniwar Wada","Aga Khan Palace","Sinhagad Fort","Osho International Meditation Resort"], culture:["Ganesh Chaturthi (2nd only to Mumbai)","Lavani dance","Tamasha theatre"], note:"Osho's Foundation attracts thousands of international visitors annually." },
  { region:"West India", state:"Maharashtra", city:"Aurangabad", food:["Naan Qalia","Tahri","Sheer Khurma"], famous:"Gateway to Ajanta & Ellora · Mughal heritage", attractions:["Ajanta Caves (UNESCO)","Ellora Caves (UNESCO)","Bibi Ka Maqbara","Daulatabad Fort"], culture:["Himroo weaving (GI tag)","Paithani silk saree (GI tag)"], note:"Ajanta: 2,000-year-old Buddhist murals — finest ancient paintings in the world." },
  { region:"West India", state:"Maharashtra", city:"Ratnagiri / Konkan", food:["Alphonso Mangoes (GI tag)","Malvani Fish Curry","Solkadhi","Kokum Sharbat"], famous:"Alphonso mango capital · Konkan coastal culture · Sea forts", attractions:["Sindhudurg Fort (sea fort by Shivaji)","Ganpatipule Temple"], culture:["Konkani culture","Malvani cuisine"], note:"Sindhudurg Fort is entirely surrounded by sea." },
  { region:"West India", state:"Gujarat", city:"Ahmedabad", food:["Dhokla","Khandvi","Fafda Jalebi","Undhiyu (winter)","Thepla","Dal Dhokli"], famous:"First UNESCO World Heritage City in India · Gandhi's Sabarmati Ashram", attractions:["Sabarmati Ashram","Adalaj Stepwell","Sidi Saiyyed Mosque","Swaminarayan Akshardham"], culture:["Navratri Garba (UNESCO)","Uttarayan Kite Festival (Jan 14)","Patola silk (Patan)"], note:"India's first UNESCO World Heritage City." },
  { region:"West India", state:"Gujarat", city:"Rann of Kutch", food:["Dabeli (Kutchi origin)","Rotla with Bajra","Kutchi Kadhi"], famous:"World's largest salt flat · Rann Utsav · Kutchi handicrafts", attractions:["White Rann","Kala Dungar","Indian Wild Ass Sanctuary","Dhordo village"], culture:["Rann Utsav festival (Oct-Feb)","Kutchi embroidery (16+ sub-styles)","Bandhani","Bhujodi weaving"], note:"Salt desert in summer, seasonal wetland in monsoon." },
  { region:"West India", state:"Goa", city:"North Goa", food:["Goan Fish Curry","Prawn Balchão","Bebinca","Sorpotel","Xacuti","Vindaloo","Feni (cashew liquor)"], famous:"Beach tourism · Portuguese heritage · Church architecture · Nightlife", attractions:["Bom Jesus Basilica (UNESCO)","Se Cathedral","Fort Aguada","Calangute & Baga beaches","Dudhsagar Falls"], culture:["Goa Carnival","Shigmo spring festival","Mando music","Tiatr theatre"], note:"Portuguese colony until 1961 — last European colony in India." },
  { region:"East India", state:"West Bengal", city:"Kolkata", food:["Rosogolla (GI tag)","Sandesh","Mishti Doi","Kosha Mangsho","Hilsa fish in mustard","Kati Roll","Phuchka","Jhalmuri","Kolkata Biryani"], famous:"Cultural capital · Nobel laureate city · Colonial heritage · Bengali intellectual tradition", attractions:["Victoria Memorial","Howrah Bridge","Kalighat Temple","Dakshineswar Temple","Indian Museum","Park Street"], culture:["Durga Puja (UNESCO)","Tagore legacy (Nobel 1913)","Baul folk music","Satyajit Ray cinema","Kumartuli idol art"], note:"Durga Puja: 45,000+ pandals, UNESCO-listed." },
  { region:"East India", state:"West Bengal", city:"Darjeeling", food:["Darjeeling First Flush Tea (GI tag)","Momos","Thukpa","Gundruk","Chhurpi"], famous:"Queen of Hills · World's finest teas · UNESCO toy train", attractions:["Tiger Hill sunrise","Darjeeling Himalayan Railway (UNESCO)","Happy Valley Tea Estate","Peace Pagoda"], culture:["Gorkha community heritage","Lepcha tribe","Losar","Tea garden walks"], note:"First Flush is among world's most expensive teas. UNESCO toy train since 1881." },
  { region:"East India", state:"Odisha", city:"Puri", food:["Khechudi","Dalma","Chhena Poda","Rasagola","Malpua"], famous:"Jagannath Temple · Rath Yatra (world's largest chariot festival) · Char Dham", attractions:["Jagannath Temple","Puri Beach","Rath Yatra route","Chilika Lake (Asia's largest brackish lake)"], culture:["Rath Yatra (UNESCO)","Odissi dance origin","Sand art (Sudarsan Pattnaik)"], note:"Rath Yatra gave English the word 'juggernaut'." },
  { region:"East India", state:"Odisha", city:"Konark", food:[], famous:"Sun Temple — UNESCO World Heritage · Chariot-shaped temple", attractions:["Konark Sun Temple (UNESCO)","Chandrabhaga Beach"], culture:["Konark Dance Festival (December)"], note:"Sun Temple built 13th century as chariot of Sun God." },
  { region:"East India", state:"Bihar", city:"Patna", food:["Litti Chokha","Sattu Paratha","Khaja","Tilkut (GI tag)","Makhana dishes"], famous:"Pataliputra — ancient Mauryan Empire capital · Ganga city", attractions:["Patna Museum","Gol Ghar","Takht Sri Patna Sahib"], culture:["Chhath Puja (UNESCO nominee)","Madhubani art (GI tag)"], note:"Chhath Puja most intensely celebrated in Bihar. Makhana is a global superfood export." },
  { region:"East India", state:"Bihar", city:"Bodh Gaya", food:["Simple vegetarian","Tibetan Thukpa"], famous:"Where Buddha attained enlightenment · Holiest Buddhist site on Earth", attractions:["Mahabodhi Temple (UNESCO)","Bodhi Tree","Giant Buddha statue","Dungeshwari caves"], culture:["Buddha Jayanti","International Buddhist pilgrimage"], note:"Most important Buddhist pilgrimage site in the world." },
  { region:"Northeast India", state:"Assam", city:"Guwahati", food:["Masor Tenga","Duck Curry","Pork with bamboo shoots","Pithas (rice cakes)","Khar"], famous:"Gateway to Northeast · Kamakhya Temple · Brahmaputra · Tea & silk", attractions:["Kamakhya Temple","Umananda Island Temple","Pobitora WLS (rhinos)"], culture:["Bihu (UNESCO nominee)","Assam Muga silk (GI tag)","Sattriya dance (UNESCO)"], note:"Muga silk (golden silk) produced only in Assam — world's rarest commercial silk." },
  { region:"Northeast India", state:"Assam", city:"Kaziranga", food:[], famous:"One-horned rhinoceros conservation · UNESCO World Heritage", attractions:["Kaziranga National Park (UNESCO)","Orang National Park"], culture:["Conservation story — rhino grew from 12 (1905) to 2,600+"], note:"70% of world's one-horned rhinos live here. Highest tiger density globally." },
  { region:"Northeast India", state:"Meghalaya", city:"Shillong", food:["Jadoh (rice with meat)","Doh Khlieh (pork salad)","Tungrymbai","Bamboo shoot dishes"], famous:"Scotland of the East · Rock music capital of India · Matrilineal society", attractions:["Don Bosco Museum","Ward's Lake","Umiam Lake","Mawphlang Sacred Forest"], culture:["Khasi matrilineal society","Nongkrem dance","Wangala (Garo)","Shillong Chamber Choir (Grammy nominee)"], note:"Highest density of rock bands per capita of any Indian city." },
  { region:"Northeast India", state:"Meghalaya", city:"Cherrapunji", food:[], famous:"Wettest place on Earth · Living root bridges · Spectacular waterfalls", attractions:["Nohkalikai Falls (4th highest in world)","Living Root Bridges (Nongriat)","Mawsmai Cave"], culture:["Khasi root bridge engineering tradition (15-20 years to grow)","Sacred groves"], note:"Living Root Bridges are made from rubber tree roots trained over 15-20 years." },
  { region:"Northeast India", state:"Nagaland", city:"Kohima", food:["Smoked pork + Axone (fermented soy)","Bamboo shoot curry","Naga Ghost Pepper (Bhut Jolokia) dishes"], famous:"Hornbill Festival · Naga warrior heritage · WW2 Battle of Kohima", attractions:["Kohima War Cemetery","Nagaland State Museum","Dzukou Valley","Japfü Peak"], culture:["Hornbill Festival (December — all 16 Naga tribes)","Tribal tattoo traditions","Naga shawl weaving"], note:"Battle of Kohima (1944) stopped Japanese advance into India. Bhut Jolokia: Guinness hottest chili 2007." },
  { region:"Northeast India", state:"Manipur", city:"Imphal", food:["Eromba","Singju (salad)","Chamthong","Kangshoi","Ngari dishes"], famous:"Polo's birthplace · Ras Lila dance · Ima Keithel (world's largest women-run market)", attractions:["Ima Keithel women's market","Loktak Lake","Kangla Fort","Keibul Lamjao NP (floating NP)"], culture:["Manipuri Ras Lila dance","Polo origin","Ima Keithel — 3,000+ women vendors, no men"], note:"Keibul Lamjao is world's only floating national park." },
  { region:"Northeast India", state:"Sikkim", city:"Gangtok", food:["Momos","Thukpa","Phagshapa (pork)","Sel Roti","Chang (millet beer)"], famous:"Himalayan Buddhist kingdom · First fully organic state · Kanchenjunga", attractions:["Rumtek Monastery","Nathu La Pass (Indo-China border)","Tsomgo Lake","Yumthang Valley"], culture:["Losar","Saga Dawa","Lepcha indigenous tribe","First Indian state 100% organic (2016)"], note:"First Indian state to declare 100% organic farming." },
  { region:"Central India", state:"Madhya Pradesh", city:"Khajuraho", food:["Dal Bafla"], famous:"Chandela dynasty temples with erotic sculptures · UNESCO World Heritage", attractions:["Khajuraho Temples — Western Group (UNESCO)","Eastern Group (Jain)","Raneh Falls"], culture:["Khajuraho Dance Festival (February)","Chandela tradition"], note:"Erotic sculptures are only ~10% of carvings — rest is religious iconography." },
  { region:"Central India", state:"Madhya Pradesh", city:"Gwalior", food:["Bedai","Gajak (GI tag)","Moong Dal Kachori"], famous:"Gwalior Fort · Scindia dynasty · Gwalior Gharana (oldest Hindustani music)", attractions:["Gwalior Fort","Jai Vilas Palace (Scindia)","Tansen's Tomb"], culture:["Gwalior Gharana (oldest Hindustani music)","Tansen Sangeet Samaroh"], note:"Oldest surviving gharana of Hindustani classical music. Tansen is buried here." },
  { region:"Central India", state:"Madhya Pradesh", city:"Orchha", food:["Dal Bafla","Khichdi"], famous:"Medieval Bundela dynasty capital · Ram Raja Temple (only place Ram worshipped as king)", attractions:["Jahangir Mahal","Ram Raja Temple","Orchha Fort","Chaturbhuj Temple"], culture:["Ram Rajya tradition (police give daily military salute to Ram)","Bundela folk art"], note:"Only temple where Ram is worshipped as king." },
  { region:"Central India", state:"Chhattisgarh", city:"Raipur / Bastar", food:["Chila (rice crepe)","Fara","Angakar Roti","Bafauri"], famous:"Rice bowl of India · Tribal heartland · Bastar craft tradition", attractions:["Chitrakote Falls (Niagara of India)","Danteshwara Temple (Bastar)","Sirpur Buddhist site"], culture:["Bastar Dussehra (world's longest festival — 75 days)","Dhokra metal casting (4,000+ years old)","Gond art"], note:"Bastar Dussehra: world's longest festival at 75 days." },
  { region:"Union Territories", state:"Jammu & Kashmir", city:"Srinagar", food:["Rogan Josh (GI tag)","Yakhni","Gushtaba","Dum Aloo","Kahwa (saffron tea)","Sheer Chai","Haak"], famous:"Dal Lake · Paradise on Earth · Wazwan feast · Saffron · Pashmina shawls", attractions:["Dal Lake & Shikara rides","Shalimar Bagh","Nishat Bagh","Shankaracharya Temple","Gulmarg (skiing)"], culture:["Wazwan (36-dish feast)","Pashmina shawl (GI tag)","Kani weaving","Sufi music"], note:"Kashmiri Pashmina from Changthangi goat fiber at 4,000m altitude." },
  { region:"Union Territories", state:"Ladakh", city:"Leh", food:["Thukpa","Skyu (Ladakhi pasta stew)","Tsampa","Butter tea (Po Cha)","Chang (barley beer)"], famous:"Cold desert · Buddhist capital · Pangong Lake · Khardung La · India's highest UT", attractions:["Pangong Tso","Thiksey Monastery","Hemis Monastery","Khardung La Pass","Nubra Valley"], culture:["Hemis Festival","Losar","Ladakhi archery","Sindhu Darshan"], note:"Hemis Festival displays world's largest Thangka painting once every 12 years." },
  { region:"Union Territories", state:"Puducherry", city:"Puducherry", food:["French crepes","Pondicherry fish curry","Avial","Filter coffee"], famous:"French colonial heritage · Sri Aurobindo Ashram · Auroville", attractions:["Sri Aurobindo Ashram","Auroville","White Town French Quarter","Promenade Beach"], culture:["Auroville (50+ nationalities)","Integral Yoga","French-Tamil cultural fusion"], note:"Auroville (1968) governed by UNESCO charter — utopian international township." },
  { region:"Union Territories", state:"Andaman & Nicobar", city:"Port Blair / Havelock", food:["Coconut prawn curry","Grilled seafood","Red snapper curry"], famous:"Cellular Jail · Tropical island paradise · Coral reefs · Isolated tribes", attractions:["Cellular Jail (Kala Pani)","Radhanagar Beach","Havelock reefs","Barren Island (India's only active volcano)"], culture:["Sentinel Island tribe (most isolated people on Earth)","Freedom fighter history"], note:"North Sentinelese: most isolated people on Earth, legally protected." },
  { region:"Union Territories", state:"Chandigarh", city:"Chandigarh", food:["Amritsari Kulcha","Butter Chicken","Lassi","Chole Bhature"], famous:"Le Corbusier's planned city · Capital of two states (Punjab + Haryana) · Rock Garden", attractions:["Rock Garden (Nek Chand, recycled art)","Sukhna Lake","Rose Garden","Capitol Complex (UNESCO)"], culture:["Le Corbusier's modernist architecture","Only city with two state capitals","Nek Chand's recycled art"], note:"Capitol Complex UNESCO listed (2016). Rock Garden secretly built from industrial waste, discovered 1975." },
];

const RESTAURANTS = [
  { state:"Delhi", city:"Old Delhi", name:"Karim's", address:"Near Jama Masjid, 16 Gali Kababian, Old Delhi 110006", dishes:"Seekh Kebab, Mutton Korma, Biryani", type:"Iconic / Legacy", note:"Est. 1913 — most legendary Mughlai restaurant in India.", rating:5 },
  { state:"Delhi", city:"New Delhi", name:"Sita Ram Diwan Chand", address:"243 Chitli Qabar, Paharganj, New Delhi 110055", dishes:"Chole Bhature (legendary)", type:"Street / Dhaba", note:"Opens 8am. Best Chole Bhature in Delhi by consensus. Cash only.", rating:5 },
  { state:"Delhi", city:"New Delhi", name:"Bukhara — ITC Maurya", address:"ITC Maurya Hotel, Sardar Patel Marg, Diplomatic Enclave 110021", dishes:"Dal Bukhara, Kebabs, Sikandari Raan, Tandoori", type:"Fine Dining", note:"Ranked one of Asia's finest restaurants for 35+ years. Dal Bukhara slow-cooked 18 hours.", rating:5 },
  { state:"Delhi", city:"New Delhi", name:"Indian Accent — The Lodhi", address:"The Lodhi Hotel, Lodi Road, New Delhi 110003", dishes:"Modern Indian tasting menu", type:"Fine Dining", note:"India's top-ranked fine dining. Chef Manish Mehrotra. Book weeks in advance.", rating:5 },
  { state:"Delhi", city:"Old Delhi", name:"Paranthe Wali Gali", address:"Paranthe Wali Gali, Chandni Chowk, Old Delhi 110006", dishes:"Stuffed parathas — 150+ varieties", type:"Street / Dhaba", note:"Lane of paratha shops running since 1870s. Try khoya paratha, rabri paratha.", rating:4 },
  { state:"Delhi", city:"Old Delhi", name:"Moti Mahal (Original)", address:"3703 Netaji Subhash Marg, Daryaganj, New Delhi 110002", dishes:"Butter Chicken (claimed origin), Dal Makhani, Tandoori Chicken", type:"Heritage Eatery", note:"Credited as birthplace of Butter Chicken. Est. 1947. Go to original only — avoid franchise.", rating:4 },
  { state:"Uttar Pradesh", city:"Varanasi", name:"Kashi Chat Bhandar", address:"Thatheri Bazar, near Vishwanath Gali, Varanasi 221001", dishes:"Tamatar Chaat, Dahi Bhalla, local street food", type:"Street / Dhaba", note:"Most iconic chaat shop in Varanasi. Decades-old. Cash only.", rating:5 },
  { state:"Uttar Pradesh", city:"Varanasi", name:"Blue Lassi Shop", address:"Near Vishwanath Gali, Varanasi 221001", dishes:"Lassi — fruit, dry fruit, chocolate varieties (clay pots)", type:"Heritage Eatery", note:"100+ year old clay pot lassi shop. Most photographed food spot in Varanasi.", rating:5 },
  { state:"Uttar Pradesh", city:"Lucknow", name:"Tunday Kababi (Original)", address:"Aminabad, Lucknow 226018", dishes:"Galouti Kebab — original recipe with 160+ spices", type:"Heritage Eatery", note:"Est. 1905 — over 100 years old. Vegetarian galouti also available. Cash only.", rating:5 },
  { state:"Uttar Pradesh", city:"Lucknow", name:"Idris ki Biryani", address:"Royal Hotel, Chowk, Lucknow", dishes:"Mutton Dum Biryani, Nihari", type:"Street / Dhaba", note:"Night-time institution. Opens late evening only. Sells out fast. No frills.", rating:5 },
  { state:"Uttar Pradesh", city:"Agra", name:"Esphahan — The Oberoi Amarvilas", address:"The Oberoi Amarvilas, Taj East Gate Road, Agra 282001", dishes:"Mughal fine dining — slow-cooked curries, tandoori", type:"Fine Dining", note:"Most atmospheric restaurant in India — Taj Mahal view from window. Reserve window seat.", rating:5 },
  { state:"Punjab", city:"Amritsar", name:"Kesar Da Dhaba", address:"Near Telephone Exchange, Shastri Market, Town Hall, Amritsar 143001", dishes:"Makki di Roti, Sarson da Saag, Dal Makhani", type:"Heritage Eatery", note:"Est. 1916. Over 100 years old. Ghee-rich authentic Punjabi food.", rating:5 },
  { state:"Punjab", city:"Amritsar", name:"Kulcha Land", address:"Ranjit Avenue, Amritsar 143001", dishes:"Amritsari Kulcha — butter stuffed, many varieties", type:"Heritage Eatery", note:"Most celebrated kulcha spot in Amritsar. Book ahead for weekends.", rating:5 },
  { state:"Punjab", city:"Amritsar", name:"Guru Ka Langar — Golden Temple", address:"Golden Temple complex, Amritsar 143001", dishes:"Free vegetarian community meal (langar)", type:"Heritage Eatery", note:"World's largest free community kitchen — 100,000+ people daily. Open 24/7. Completely free.", rating:5 },
  { state:"Rajasthan", city:"Jaipur", name:"Laxmi Mishtan Bhandar (LMB)", address:"Johari Bazaar, Jaipur 302003", dishes:"Rajasthani thali, Ghewar, Sohan Halwa, Pyaaz Kachori", type:"Heritage Eatery", note:"Est. 1954. Most iconic sweets and thali restaurant in Jaipur.", rating:5 },
  { state:"Rajasthan", city:"Jaipur", name:"Rawat Mishthan Bhandar", address:"Station Road, near Railway Station, Jaipur 302006", dishes:"Pyaaz Kachori, Dal Kachori, sweets", type:"Street / Dhaba", note:"Lines out the door every morning. Best kachori in Jaipur. Opens early, finishes early.", rating:5 },
  { state:"Rajasthan", city:"Jaipur", name:"1135 AD — Amber Fort", address:"Amer Fort Road, Jaipur 302028", dishes:"Royal Rajput cuisine in fort setting", type:"Fine Dining", note:"Restaurant inside Amer Fort. Most dramatic dining setting in Jaipur. Book ahead.", rating:4 },
  { state:"Rajasthan", city:"Jodhpur", name:"Shri Mishrilal Hotel (Lassi Corner)", address:"Near Clock Tower, Sardar Market, Jodhpur 342001", dishes:"Makhaniya Lassi — most famous lassi in Rajasthan", type:"Street / Dhaba", note:"Thick, fresh, with khoya topping. Cash only. Opens morning.", rating:5 },
  { state:"Rajasthan", city:"Udaipur", name:"Ambrai Restaurant", address:"Amet Haveli, Hanuman Ghat Road, Udaipur 313001", dishes:"Dal Baati, Gatte ki Sabzi, Ker Sangri", type:"Heritage Eatery", note:"Best view of Lake Pichola + City Palace while dining.", rating:4 },
  { state:"Maharashtra", city:"Mumbai", name:"Britannia & Co.", address:"Wakefield House, 11 Sprott Road, Ballard Estate, Fort, Mumbai 400001", dishes:"Berry Pulao, Dhansak, Mutton Salli (Parsi cuisine)", type:"Heritage Eatery", note:"Est. 1923 — Parsi institution. Berry Pulao is irreplaceable. Closed Sundays. Lunch only.", rating:5 },
  { state:"Maharashtra", city:"Mumbai", name:"Bademiya", address:"Tulloch Road, Apollo Bunder, Colaba, Mumbai 400001", dishes:"Seekh Kebab, Chicken Tikka, Baida Roti — street-side", type:"Street / Dhaba", note:"Mumbai street food institution since 1946. Open late night. Iconic post-dinner stop.", rating:4 },
  { state:"Maharashtra", city:"Mumbai", name:"Leopold Café", address:"S.B. Singh Road, Colaba Causeway, Colaba, Mumbai 400001", dishes:"Continental, Indian, beer — heritage atmosphere", type:"Heritage Eatery", note:"Est. 1871. Survived 2008 Mumbai attacks — bullet marks still visible. Most photographed café in Mumbai.", rating:4 },
  { state:"Maharashtra", city:"Mumbai", name:"The Table", address:"14 AB Nair Road, Juhu, Mumbai 400049", dishes:"Modern global cuisine — innovative and seasonal", type:"Fine Dining", note:"One of India's top fine dining restaurants. Chef Alex Sanchez. Regularly in best India restaurant lists.", rating:5 },
  { state:"Maharashtra", city:"Pune", name:"Bedekar Tea Stall & Misal", address:"1187/b, Sadashiv Peth, near Kumthekar Bridge, Pune 411030", dishes:"Pune-style Misal Pav", type:"Street / Dhaba", note:"Most famous misal spot in Pune among purists. Very small. Cash only. Queues out the door.", rating:5 },
  { state:"Gujarat", city:"Ahmedabad", name:"Agashiye — House of MG", address:"House of MG, Opposite Sidi Saiyyed Mosque, Lal Darwaja, Ahmedabad 380001", dishes:"Gujarati thali — changes daily, pure vegetarian", type:"Fine Dining", note:"Rooftop restaurant in heritage hotel. India's best rotating Gujarati thali. Menu changes daily. Book ahead.", rating:5 },
  { state:"Goa", city:"Panaji", name:"Ritz Classic", address:"Dr. D.D. Deshpande Road, Near Don Bosco School, Panaji, Goa 403001", dishes:"Goan Fish Curry, Prawn Balchão, Sorpotel", type:"Heritage Eatery", note:"Best authentic Goan food in Panaji. Simple setting, serious cooking.", rating:5 },
  { state:"Goa", city:"Calangute", name:"Infantaria", address:"Calangute-Baga Road, near St. John the Baptist Church, Calangute 403516", dishes:"Beef cafreal, Bebinca, Goan sausage, pastries", type:"Cafe / Bakery", note:"Most beloved Goan café for breakfast. Beef cafreal sandwich and Bebinca are essential.", rating:5 },
  { state:"West Bengal", city:"Kolkata", name:"Peter Cat", address:"18 Park Street, Kolkata 700016", dishes:"Chelo Kebab (Kolkata's most iconic), sizzlers, Continental", type:"Heritage Eatery", note:"Est. 1975. Legendary Chelo Kebab — rice with kebabs and egg. Book ahead for weekends.", rating:5 },
  { state:"West Bengal", city:"Kolkata", name:"Mocambo", address:"25B Park Street, Kolkata 700016", dishes:"Devilled Crab, Chicken a la Kiev, sizzlers (Continental)", type:"Heritage Eatery", note:"Est. 1956. Park Street institution. Famous Devilled Crab. Reservations needed.", rating:5 },
  { state:"West Bengal", city:"Kolkata", name:"Flury's", address:"18 Park Street, Kolkata 700016", dishes:"Pastries, tea, breakfast, rum balls, plum cake", type:"Cafe / Bakery", note:"Est. 1927 by Swiss couple. Kolkata's most famous bakery. Queues on weekends.", rating:5 },
  { state:"West Bengal", city:"Kolkata", name:"6 Ballygunge Place", address:"6 Ballygunge Place, Kolkata 700019", dishes:"Authentic Bengali — Hilsa in mustard, Rohu, Prawn curry", type:"Heritage Eatery", note:"Gold standard for traditional Bengali food in a restaurant setting.", rating:5 },
  { state:"West Bengal", city:"Darjeeling", name:"Glenary's Bakery & Restaurant", address:"Nehru Road, Darjeeling 734101", dishes:"Darjeeling tea, English breakfast, pastries, baked goods", type:"Cafe / Bakery", note:"Est. 1935. Most iconic café in Darjeeling. Live music evenings. Mountain view.", rating:5 },
  { state:"Tamil Nadu", city:"Chennai", name:"Saravana Bhavan", address:"293 Rangarajapuram Main Road, Kodambakkam, Chennai 600024", dishes:"Dosa, Idli Sambar, Pongal (pure vegetarian)", type:"Heritage Eatery", note:"Est. 1981. Now in 20+ countries. Original Chennai branch is still the best.", rating:5 },
  { state:"Tamil Nadu", city:"Chennai", name:"Ratna Café", address:"106 Triplicane High Road, Triplicane, Chennai 600005", dishes:"Idli, Sambar Idly — the gold standard", type:"Heritage Eatery", note:"The most famous idli-sambar spot in Chennai. Opens early morning.", rating:5 },
  { state:"Tamil Nadu", city:"Chennai", name:"Amethyst Café", address:"24 Whites Road, Royapettah, Chennai 600014", dishes:"Global café menu, Kerala fish curry, desserts", type:"Cafe / Bakery", note:"Housed in restored warehouse with lush gardens. Most beautiful café setting in Chennai.", rating:5 },
  { state:"Karnataka", city:"Bengaluru", name:"MTR — Mavalli Tiffin Rooms", address:"14 Lalbagh Road, Mavalli, Basavanagudi, Bengaluru 560004", dishes:"Masala Dosa (inventor), Rava Idly (inventor), filter coffee", type:"Heritage Eatery", note:"Est. 1924. MTR invented Masala Dosa and Rava Idly. Perpetual queues — arrive before 7:30am.", rating:5 },
  { state:"Karnataka", city:"Bengaluru", name:"CTR — Central Tiffin Room", address:"7th Cross, Margosa Road, Malleshwaram, Bengaluru 560003", dishes:"Benne (butter) Masala Dosa — Bengaluru's best", type:"Heritage Eatery", note:"Est. 1920s. The Benne Masala Dosa here is irreplaceable. Opens 7am, closes when sold out.", rating:5 },
  { state:"Karnataka", city:"Bengaluru", name:"Karavalli — Gateway Hotel", address:"66 Residency Road, Bengaluru 560025", dishes:"Coastal South Indian — Meen Pollichathu, Mangalorean curries, Kerala seafood", type:"Fine Dining", note:"Most celebrated coastal Indian restaurant in Bengaluru. Regularly in India's best restaurant lists.", rating:5 },
  { state:"Karnataka", city:"Bengaluru", name:"Vidyarthi Bhavan", address:"32 Gandhi Bazar Main Road, Basavanagudi, Bengaluru 560004", dishes:"Masala Dosa, Vada — old-school South Indian", type:"Heritage Eatery", note:"Est. 1943. Crispy dosa, different from MTR style. Perpetual queues on weekends. No reservations.", rating:5 },
  { state:"Telangana", city:"Hyderabad", name:"Café Bahar — Hyderguda", address:"4-1-1174/1, King Koti Road, Hyderguda, Hyderabad 500029", dishes:"Hyderabadi Dum Biryani, Irani Chai, Kebabs", type:"Street / Dhaba", note:"Hyderabad's most legendary biryani. Locals drive from Bangalore for this. Always queues.", rating:5 },
  { state:"Telangana", city:"Hyderabad", name:"Hotel Shadab — Old City", address:"Ghansi Bazar, Near Charminar, Hyderabad 500002", dishes:"Hyderabadi Biryani, Haleem, Paya", type:"Heritage Eatery", note:"Near Charminar, authentic Old City experience. One of Hyderabad's oldest biryani houses.", rating:5 },
  { state:"Telangana", city:"Hyderabad", name:"Nimrah Café — Charminar", address:"Near Charminar, Old City, Hyderabad 500002", dishes:"Irani Chai + Osmania Biscuits", type:"Street / Dhaba", note:"Open since 1993. The most iconic Irani chai + Osmania biscuits experience in Hyderabad.", rating:5 },
  { state:"Kerala", city:"Kochi", name:"The Rice Boat — Taj Malabar", address:"Willingdon Island, Kochi 682009", dishes:"Kerala seafood — Karimeen Pollichathu, Prawn Moilee", type:"Fine Dining", note:"Taj Malabar's signature restaurant. Boat-shaped design overlooking harbor. Best fine dining seafood in Kerala.", rating:5 },
  { state:"Kerala", city:"Kochi", name:"Kashi Art Café", address:"Burgher Street, Fort Kochi 682001", dishes:"Western breakfast, banana pancakes, fresh juices, artisanal coffee", type:"Cafe / Bakery", note:"Most loved café in Fort Kochi. Art gallery + café. Perfect Fort Kochi morning experience.", rating:5 },
  { state:"Kerala", city:"Thiruvananthapuram", name:"Villa Maya", address:"120 Infantry Road, Thiruvananthapuram 695001", dishes:"Kerala fine dining — Sadya, seafood in 18th century Dutch manor", type:"Fine Dining", note:"Award-winning restaurant in an 18th century Dutch manor. Kerala's most atmospheric dining.", rating:5 },
  { state:"Jammu & Kashmir", city:"Srinagar", name:"Ahdoos Restaurant", address:"Residency Road, Lal Chowk, Srinagar 190001", dishes:"Wazwan — Rogan Josh, Gushtaba, Yakhni, Rishta", type:"Heritage Eatery", note:"Most famous restaurant for authentic Wazwan in Srinagar. Est. 1918.", rating:5 },
];

const REGIONS = ["All","North India","South India","West India","East India","Northeast India","Central India","Union Territories"];

const REGION_GRADIENTS = {
  "North India":       ["#FF6B35","#F7931E"],
  "South India":       ["#0EA5E9","#0284C7"],
  "West India":        ["#8B5CF6","#7C3AED"],
  "East India":        ["#10B981","#059669"],
  "Northeast India":   ["#F59E0B","#D97706"],
  "Central India":     ["#EC4899","#DB2777"],
  "Union Territories": ["#6366F1","#4F46E5"],
};

const TYPE_COLORS = {
  "Street / Dhaba":   "#F59E0B",
  "Fine Dining":      "#8B5CF6",
  "Heritage Eatery":  "#EF4444",
  "Iconic / Legacy":  "#EC4899",
  "Cafe / Bakery":    "#10B981",
};

// ─── COMPONENTS ──────────────────────────────────────────────────────────────
function StarRating({ rating }) {
  return (
    <span style={{ color:"#F59E0B", fontSize:12, letterSpacing:1 }}>
      {"★".repeat(rating)}{"☆".repeat(5-rating)}
    </span>
  );
}

function Tag({ children, color="#374151", bg="#F3F4F6" }) {
  return (
    <span style={{
      display:"inline-block", padding:"2px 8px", borderRadius:99,
      fontSize:11, fontWeight:600, color, background:bg,
      marginRight:4, marginBottom:4, letterSpacing:0.3
    }}>{children}</span>
  );
}

function PlaceCard({ place, onClick }) {
  const [g1, g2] = REGION_GRADIENTS[place.region] || ["#6366F1","#4F46E5"];
  return (
    <div onClick={onClick} style={{
      background:"#FFFFFF",
      borderRadius:16,
      overflow:"hidden",
      boxShadow:"0 2px 12px rgba(0,0,0,0.08)",
      cursor:"pointer",
      transition:"transform 0.15s, box-shadow 0.15s",
      marginBottom:12,
      border:"1px solid #F1F5F9"
    }}
    onTouchStart={e => e.currentTarget.style.transform="scale(0.98)"}
    onTouchEnd={e => e.currentTarget.style.transform="scale(1)"}
    >
      <div style={{
        height:6,
        background:`linear-gradient(90deg, ${g1}, ${g2})`
      }}/>
      <div style={{ padding:"14px 16px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
          <div>
            <div style={{ fontSize:17, fontWeight:700, color:"#0F172A", lineHeight:1.2 }}>{place.city}</div>
            <div style={{ fontSize:12, color:"#64748B", marginTop:2 }}>{place.state}</div>
          </div>
          <span style={{
            fontSize:10, fontWeight:700, color:g1,
            background:`${g1}18`, padding:"3px 9px", borderRadius:99,
            whiteSpace:"nowrap", marginLeft:8
          }}>{place.region}</span>
        </div>
        <div style={{ fontSize:13, color:"#475569", marginBottom:10, lineHeight:1.5 }}>
          {place.famous}
        </div>
        {place.food.length > 0 && (
          <div style={{ display:"flex", flexWrap:"wrap" }}>
            {place.food.slice(0,3).map(f => (
              <Tag key={f} color="#92400E" bg="#FEF3C7">{f}</Tag>
            ))}
            {place.food.length > 3 && <Tag color="#92400E" bg="#FEF3C7">+{place.food.length-3} more</Tag>}
          </div>
        )}
      </div>
    </div>
  );
}

function PlaceDetail({ place, onClose }) {
  const [g1, g2] = REGION_GRADIENTS[place.region] || ["#6366F1","#4F46E5"];
  return (
    <div style={{
      position:"fixed", inset:0, zIndex:100,
      background:"#FFFFFF",
      overflowY:"auto",
      WebkitOverflowScrolling:"touch"
    }}>
      {/* Hero */}
      <div style={{
        background:`linear-gradient(135deg, ${g1}, ${g2})`,
        padding:"20px 20px 28px",
        position:"relative"
      }}>
        <button onClick={onClose} style={{
          background:"rgba(255,255,255,0.2)",
          border:"none", borderRadius:99,
          color:"#FFFFFF", fontSize:14, fontWeight:600,
          padding:"6px 14px", cursor:"pointer", marginBottom:16
        }}>← Back</button>
        <div style={{ fontSize:28, fontWeight:800, color:"#FFFFFF", lineHeight:1.2 }}>{place.city}</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,0.8)", marginTop:4 }}>{place.state} · {place.region}</div>
      </div>

      <div style={{ padding:"20px 16px" }}>
        {/* Famous for */}
        <div style={{ background:"#F8FAFC", borderRadius:12, padding:"14px 16px", marginBottom:16 }}>
          <div style={{ fontSize:11, fontWeight:700, color:"#94A3B8", letterSpacing:1.5, textTransform:"uppercase", marginBottom:6 }}>Famous For</div>
          <div style={{ fontSize:14, color:"#1E293B", lineHeight:1.6 }}>{place.famous}</div>
        </div>

        {/* Note */}
        {place.note && (
          <div style={{ background:`${g1}12`, borderLeft:`3px solid ${g1}`, borderRadius:"0 8px 8px 0", padding:"12px 14px", marginBottom:16 }}>
            <div style={{ fontSize:13, color:"#1E293B", lineHeight:1.6, fontStyle:"italic" }}>{place.note}</div>
          </div>
        )}

        {/* Food */}
        {place.food.length > 0 && (
          <Section title="🍽️  Food & Specialties" color={g1}>
            <div style={{ display:"flex", flexWrap:"wrap" }}>
              {place.food.map(f => <Tag key={f} color="#92400E" bg="#FEF3C7">{f}</Tag>)}
            </div>
          </Section>
        )}

        {/* Attractions */}
        <Section title="📍  Must-See Attractions" color={g1}>
          {place.attractions.map((a,i) => (
            <div key={i} style={{ display:"flex", alignItems:"flex-start", marginBottom:8 }}>
              <span style={{ color:g1, marginRight:8, fontSize:16, lineHeight:1.4 }}>◆</span>
              <span style={{ fontSize:14, color:"#1E293B", lineHeight:1.5 }}>{a}</span>
            </div>
          ))}
        </Section>

        {/* Culture */}
        <Section title="🎭  Culture / Festivals / Craft" color={g1}>
          {place.culture.map((c,i) => (
            <div key={i} style={{ display:"flex", alignItems:"flex-start", marginBottom:8 }}>
              <span style={{ color:g1, marginRight:8, fontSize:16, lineHeight:1.4 }}>◆</span>
              <span style={{ fontSize:14, color:"#1E293B", lineHeight:1.5 }}>{c}</span>
            </div>
          ))}
        </Section>
      </div>
    </div>
  );
}

function Section({ title, color, children }) {
  return (
    <div style={{ marginBottom:20 }}>
      <div style={{ fontSize:12, fontWeight:700, color, letterSpacing:0.5, marginBottom:10, textTransform:"uppercase" }}>{title}</div>
      {children}
    </div>
  );
}

function RestaurantCard({ r, onClick }) {
  const typeColor = TYPE_COLORS[r.type] || "#6366F1";
  return (
    <div onClick={onClick} style={{
      background:"#FFFFFF", borderRadius:16,
      boxShadow:"0 2px 12px rgba(0,0,0,0.08)",
      cursor:"pointer", marginBottom:12,
      border:"1px solid #F1F5F9", overflow:"hidden"
    }}
    onTouchStart={e => e.currentTarget.style.transform="scale(0.98)"}
    onTouchEnd={e => e.currentTarget.style.transform="scale(1)"}
    >
      <div style={{ height:4, background:typeColor }}/>
      <div style={{ padding:"14px 16px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
          <div style={{ flex:1, paddingRight:8 }}>
            <div style={{ fontSize:16, fontWeight:700, color:"#0F172A" }}>{r.name}</div>
            <div style={{ fontSize:12, color:"#64748B", marginTop:2 }}>{r.city}, {r.state}</div>
          </div>
          <StarRating rating={r.rating}/>
        </div>
        <div style={{ display:"flex", flexWrap:"wrap", marginBottom:8 }}>
          <Tag color="white" bg={typeColor}>{r.type}</Tag>
        </div>
        <div style={{ fontSize:13, color:"#92400E", fontWeight:500, marginBottom:6 }}>
          {r.dishes.split(",").slice(0,2).join(", ")}
          {r.dishes.split(",").length > 2 ? " ..." : ""}
        </div>
        <div style={{ fontSize:12, color:"#64748B", lineHeight:1.5 }}>
          📍 {r.address.substring(0, 60)}{r.address.length > 60 ? "..." : ""}
        </div>
      </div>
    </div>
  );
}

function RestaurantDetail({ r, onClose }) {
  const typeColor = TYPE_COLORS[r.type] || "#6366F1";
  return (
    <div style={{
      position:"fixed", inset:0, zIndex:100,
      background:"#FFFFFF", overflowY:"auto",
      WebkitOverflowScrolling:"touch"
    }}>
      <div style={{ background:typeColor, padding:"20px 20px 28px" }}>
        <button onClick={onClose} style={{
          background:"rgba(255,255,255,0.2)", border:"none",
          borderRadius:99, color:"#FFFFFF", fontSize:14, fontWeight:600,
          padding:"6px 14px", cursor:"pointer", marginBottom:16
        }}>← Back</button>
        <div style={{ fontSize:26, fontWeight:800, color:"#FFFFFF", lineHeight:1.2 }}>{r.name}</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,0.85)", marginTop:6 }}>{r.city}, {r.state}</div>
        <div style={{ marginTop:10 }}><StarRating rating={r.rating}/></div>
      </div>

      <div style={{ padding:"20px 16px" }}>
        <Tag color="white" bg={typeColor}>{r.type}</Tag>

        <div style={{ background:"#F8FAFC", borderRadius:12, padding:16, marginTop:16, marginBottom:16 }}>
          <div style={{ fontSize:11, fontWeight:700, color:"#94A3B8", letterSpacing:1.5, textTransform:"uppercase", marginBottom:8 }}>📍 Address</div>
          <div style={{ fontSize:14, color:"#1E293B", lineHeight:1.6 }}>{r.address}</div>
        </div>

        <div style={{ background:"#FFFBEB", borderRadius:12, padding:16, marginBottom:16 }}>
          <div style={{ fontSize:11, fontWeight:700, color:"#92400E", letterSpacing:1.5, textTransform:"uppercase", marginBottom:8 }}>🍽️ Must Order</div>
          {r.dishes.split(",").map((d,i) => (
            <div key={i} style={{ display:"flex", alignItems:"flex-start", marginBottom:6 }}>
              <span style={{ color:typeColor, marginRight:8, fontSize:14 }}>◆</span>
              <span style={{ fontSize:14, color:"#92400E", fontWeight:500 }}>{d.trim()}</span>
            </div>
          ))}
        </div>

        <div style={{ background:`${typeColor}12`, borderLeft:`3px solid ${typeColor}`, borderRadius:"0 12px 12px 0", padding:"14px 16px" }}>
          <div style={{ fontSize:11, fontWeight:700, color:"#94A3B8", letterSpacing:1.5, textTransform:"uppercase", marginBottom:6 }}>Why Go</div>
          <div style={{ fontSize:14, color:"#1E293B", lineHeight:1.6, fontStyle:"italic" }}>{r.note}</div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("places");
  const [region, setRegion] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [selectedRest, setSelectedRest] = useState(null);
  const [restType, setRestType] = useState("All");
  const [restState, setRestState] = useState("All");

  const filteredPlaces = useMemo(() => {
    return PLACES.filter(p => {
      const matchRegion = region === "All" || p.region === region;
      const q = search.toLowerCase();
      const matchSearch = !q ||
        p.city.toLowerCase().includes(q) ||
        p.state.toLowerCase().includes(q) ||
        p.famous.toLowerCase().includes(q) ||
        p.food.some(f => f.toLowerCase().includes(q)) ||
        p.culture.some(c => c.toLowerCase().includes(q)) ||
        p.attractions.some(a => a.toLowerCase().includes(q));
      return matchRegion && matchSearch;
    });
  }, [region, search]);

  const allRestStates = useMemo(() => ["All", ...Array.from(new Set(RESTAURANTS.map(r => r.state))).sort()], []);
  const allRestTypes = ["All", ...Object.keys(TYPE_COLORS)];

  const filteredRests = useMemo(() => {
    return RESTAURANTS.filter(r => {
      const matchType = restType === "All" || r.type === restType;
      const matchState = restState === "All" || r.state === restState;
      const q = search.toLowerCase();
      const matchSearch = !q ||
        r.name.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q) ||
        r.state.toLowerCase().includes(q) ||
        r.dishes.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q);
      return matchType && matchState && matchSearch;
    });
  }, [restType, restState, search]);

  const TABS = [
    { id:"places", label:"🗺️ Places" },
    { id:"restaurants", label:"🍽️ Eat" },
  ];

  return (
    <div style={{
      background:"#F8FAFC",
      minHeight:"100vh",
      maxWidth:480,
      margin:"0 auto",
      fontFamily:"'Georgia', serif",
      paddingBottom:80
    }}>
      {/* Header */}
      <div style={{
        background:"linear-gradient(135deg, #1A1A2E 0%, #2D1B69 60%, #0F3460 100%)",
        padding:"20px 16px 0",
        position:"sticky", top:0, zIndex:50
      }}>
        <div style={{ textAlign:"center", paddingBottom:12 }}>
          <div style={{ fontSize:11, letterSpacing:3, color:"#F59E0B", textTransform:"uppercase", marginBottom:4 }}>Reference Guide</div>
          <div style={{ fontSize:24, fontWeight:800, color:"#FFFFFF", letterSpacing:-0.5 }}>🇮🇳 India</div>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", marginTop:2 }}>Food · Heritage · Culture · Travel</div>
        </div>

        {/* Search */}
        <div style={{ position:"relative", marginBottom:12 }}>
          <input
            type="text"
            placeholder="Search city, food, festival..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width:"100%", padding:"10px 16px 10px 38px",
              borderRadius:99, border:"none",
              background:"rgba(255,255,255,0.12)",
              color:"#FFFFFF", fontSize:14,
              outline:"none", boxSizing:"border-box",
              "::placeholder": { color:"rgba(255,255,255,0.5)" }
            }}
          />
          <span style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", fontSize:16 }}>🔍</span>
          {search && (
            <button onClick={() => setSearch("")} style={{
              position:"absolute", right:12, top:"50%", transform:"translateY(-50%)",
              background:"none", border:"none", color:"rgba(255,255,255,0.6)", cursor:"pointer", fontSize:16
            }}>✕</button>
          )}
        </div>

        {/* Tabs */}
        <div style={{ display:"flex", gap:0, borderBottom:"1px solid rgba(255,255,255,0.1)" }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex:1, padding:"10px 0",
              background:"none", border:"none",
              color: tab === t.id ? "#F59E0B" : "rgba(255,255,255,0.5)",
              fontSize:13, fontWeight:tab === t.id ? 700 : 500,
              cursor:"pointer",
              borderBottom: tab === t.id ? "2px solid #F59E0B" : "2px solid transparent",
              transition:"all 0.15s"
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      {/* PLACES TAB */}
      {tab === "places" && (
        <div style={{ padding:"16px 12px 0" }}>
          {/* Region chips */}
          <div style={{ overflowX:"auto", display:"flex", gap:8, paddingBottom:12, scrollbarWidth:"none" }}>
            {REGIONS.map(r => {
              const [g1] = REGION_GRADIENTS[r] || ["#6366F1"];
              const active = region === r;
              return (
                <button key={r} onClick={() => setRegion(r)} style={{
                  whiteSpace:"nowrap",
                  padding:"6px 14px",
                  borderRadius:99,
                  border: active ? "none" : "1.5px solid #E2E8F0",
                  background: active ? (r==="All" ? "#1A1A2E" : g1) : "#FFFFFF",
                  color: active ? "#FFFFFF" : "#64748B",
                  fontSize:12, fontWeight:600,
                  cursor:"pointer", flexShrink:0,
                  transition:"all 0.15s"
                }}>{r}</button>
              );
            })}
          </div>

          <div style={{ fontSize:12, color:"#94A3B8", marginBottom:12, paddingLeft:2 }}>
            {filteredPlaces.length} place{filteredPlaces.length !== 1 ? "s" : ""} found
          </div>

          {filteredPlaces.map(p => (
            <PlaceCard key={`${p.state}-${p.city}`} place={p} onClick={() => setSelectedPlace(p)}/>
          ))}

          {filteredPlaces.length === 0 && (
            <div style={{ textAlign:"center", padding:"60px 20px", color:"#94A3B8" }}>
              <div style={{ fontSize:40, marginBottom:12 }}>🔍</div>
              <div style={{ fontSize:16, fontWeight:600, marginBottom:6, color:"#64748B" }}>No results found</div>
              <div style={{ fontSize:13 }}>Try a different search term or region</div>
            </div>
          )}
        </div>
      )}

      {/* RESTAURANTS TAB */}
      {tab === "restaurants" && (
        <div style={{ padding:"16px 12px 0" }}>
          {/* Type filter */}
          <div style={{ overflowX:"auto", display:"flex", gap:8, paddingBottom:10, scrollbarWidth:"none" }}>
            {allRestTypes.map(t => {
              const active = restType === t;
              const color = TYPE_COLORS[t] || "#1A1A2E";
              return (
                <button key={t} onClick={() => setRestType(t)} style={{
                  whiteSpace:"nowrap", padding:"6px 14px",
                  borderRadius:99,
                  border: active ? "none" : "1.5px solid #E2E8F0",
                  background: active ? color : "#FFFFFF",
                  color: active ? "#FFFFFF" : "#64748B",
                  fontSize:12, fontWeight:600,
                  cursor:"pointer", flexShrink:0, transition:"all 0.15s"
                }}>{t}</button>
              );
            })}
          </div>

          {/* State filter */}
          <div style={{ marginBottom:12 }}>
            <select value={restState} onChange={e => setRestState(e.target.value)} style={{
              width:"100%", padding:"10px 14px",
              borderRadius:10, border:"1.5px solid #E2E8F0",
              background:"#FFFFFF", fontSize:13, color:"#374151",
              outline:"none", cursor:"pointer"
            }}>
              {allRestStates.map(s => <option key={s} value={s}>{s === "All" ? "All States / UTs" : s}</option>)}
            </select>
          </div>

          <div style={{ fontSize:12, color:"#94A3B8", marginBottom:12, paddingLeft:2 }}>
            {filteredRests.length} restaurant{filteredRests.length !== 1 ? "s" : ""} found
          </div>

          {filteredRests.map((r,i) => (
            <RestaurantCard key={i} r={r} onClick={() => setSelectedRest(r)}/>
          ))}

          {filteredRests.length === 0 && (
            <div style={{ textAlign:"center", padding:"60px 20px", color:"#94A3B8" }}>
              <div style={{ fontSize:40, marginBottom:12 }}>🍽️</div>
              <div style={{ fontSize:16, fontWeight:600, marginBottom:6, color:"#64748B" }}>No restaurants found</div>
              <div style={{ fontSize:13 }}>Try different filters</div>
            </div>
          )}
        </div>
      )}

      {/* Detail overlays */}
      {selectedPlace && <PlaceDetail place={selectedPlace} onClose={() => setSelectedPlace(null)}/>}
      {selectedRest && <RestaurantDetail r={selectedRest} onClose={() => setSelectedRest(null)}/>}
    </div>
  );
}
