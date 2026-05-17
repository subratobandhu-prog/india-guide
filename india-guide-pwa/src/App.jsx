import { useState, useMemo } from "react";

// ─── HIDDEN GEMS & DHABAS DATA ────────────────────────────────────────────
const GEMS = [
  // NORTH INDIA
  { region:"North India", state:"Delhi", city:"Delhi", name:"Kuremal Mohan Lal Kulfi Wale", type:"Sweet / Dessert", veg:"Veg", address:"2865, Kucha Pati Ram, Chawri Bazar, Old Delhi 110006", lat:28.6513, lng:77.2310, specialty:"Fruit-stuffed kulfi — mango, pomegranate stuffed into real fruit shells. Unlike anything else in India.", mustTry:"Stuffed Fruit Kulfi", highway:false, note:"Hidden inside Old Delhi lanes. No signboard. Ask locals for Kuremal." },
  { region:"North India", state:"Delhi", city:"Delhi", name:"Natraj Dahi Bhalle Wale", type:"Street Food", veg:"Veg", address:"1396, Chandni Chowk, near Town Hall, Old Delhi 110006", lat:28.6562, lng:77.2300, specialty:"Dahi bhalle and aloo tikki since 1940. The original Chandni Chowk style.", mustTry:"Dahi Bhalle, Aloo Tikki Chaat", highway:false, note:"Standing only. Cash only. Queues always. Opens noon." },
  { region:"North India", state:"Delhi", city:"Delhi", name:"Haji Shabrati Nihari Wale", type:"Non-Veg", veg:"Non-Veg", address:"1/5, Matia Mahal Road, near Jama Masjid, Old Delhi 110006", lat:28.6507, lng:77.2334, specialty:"Nihari and paya served from early morning. 70+ years old. Slow-cooked overnight.", mustTry:"Nihari with Kulcha, Paya", highway:false, note:"Opens 5am. Sells out by 10am. Go early or miss it." },
  { region:"North India", state:"Delhi", city:"Delhi", name:"Roshan Di Kulfi", type:"Sweet / Dessert", veg:"Veg", address:"2, Ajmal Khan Road, Karol Bagh, New Delhi 110005", lat:28.6519, lng:77.1909, specialty:"Thick creamy kulfi in traditional matka pots since 1946.", mustTry:"Matka Kulfi, Falooda", highway:false, note:"Karol Bagh institution. Evening peak hours." },
  { region:"North India", state:"Uttar Pradesh", city:"Agra Highway (NH-19)", name:"Paliwal Dhaba", type:"Highway Dhaba", veg:"Both", address:"Near Mathura-Agra Highway NH-19, Farah, Mathura, UP 281122", lat:27.5706, lng:77.6483, specialty:"Highway Braj-style food — kadhi, seasonal sabzi, fresh lassi. Truckers' favourite since 1970s.", mustTry:"Kadhi Chawal, Seasonal Sabzi, Lassi", highway:true, note:"No AC, no frills. The food is the reason. Stop between Delhi and Agra." },
  { region:"North India", state:"Uttar Pradesh", city:"Varanasi", name:"Deena Chaat Bhandar", type:"Street Food", veg:"Veg", address:"Dashashwamedh Road, near Ghat steps, Varanasi 221001", lat:25.3072, lng:83.0116, specialty:"Kachori sabzi and tamatar chaat served roadside since 1930s. Pilgrims eat here before the ghats.", mustTry:"Kachori Sabzi, Tamatar Chaat", highway:false, note:"No seating. Eat standing. The tamatar chaat uses a unique tangy tomato base." },
  { region:"North India", state:"Uttar Pradesh", city:"Lucknow", name:"Raheem's Korma Kaliya", type:"Non-Veg", veg:"Non-Veg", address:"Near Akbari Gate, Chowk, Lucknow 226003", lat:26.8651, lng:80.9108, specialty:"Nahari, korma, and kaliya cooked in massive iron vessels. Old city secret since 1890s.", mustTry:"Nahari, Mutton Korma, Sheermal", highway:false, note:"Tucked inside old Chowk lanes. Open only until noon. Cash only." },
  { region:"North India", state:"Punjab", city:"Amritsar", name:"Bharwan Da Dhaba", type:"Punjabi", veg:"Veg", address:"Near Town Hall, Chowk Passian, Amritsar 143001", lat:31.6340, lng:74.8723, specialty:"Dal, sabzi, and roti cooked in pure ghee. Basic but extraordinary. Since 1912.", mustTry:"Dal Makhani, Aloo Gobhi, Tandoori Roti", highway:false, note:"Open only for lunch. Long waits but worth it." },
  { region:"North India", state:"Punjab", city:"GT Road Highway", name:"Haveli Restaurant Jalandhar", type:"Highway Dhaba", veg:"Both", address:"GT Road, near Kartarpur junction, Jalandhar, Punjab 144021", lat:31.3260, lng:75.5762, specialty:"Iconic GT Road stop with Punjabi thali, lassi, and tandoor breads. Highway landmark.", mustTry:"Punjabi Thali, Makki di Roti, Lassi", highway:true, note:"On Grand Trunk Road. Popular with travelers between Delhi and Amritsar." },
  { region:"North India", state:"Rajasthan", city:"Jaipur", name:"LMB Sweets (lane inside)", type:"Sweet / Dessert", veg:"Veg", address:"Johari Bazaar lane behind main road, Jaipur 302003", lat:26.9210, lng:75.8209, specialty:"Ghewar, mawa kachori, and Rajasthani mithai made fresh daily since 1954.", mustTry:"Ghewar, Mawa Kachori, Sohan Halwa", highway:false, note:"Go to the back kitchen entrance for freshest stock." },
  { region:"North India", state:"Rajasthan", city:"Ajmer-Jaipur Highway", name:"Apno Rajasthan Dhaba", type:"Highway Dhaba", veg:"Both", address:"NH-48, Dudu, Rajasthan 303008", lat:26.7021, lng:75.6349, specialty:"Dal baati churma cooked in wood fire. Highway dhaba but genuinely authentic.", mustTry:"Dal Baati Churma, Ker Sangri, Bajra Roti", highway:true, note:"On NH-48 between Jaipur and Ajmer. Truckers and travelers both stop here." },
  { region:"North India", state:"Uttarakhand", city:"Rishikesh-Badrinath Highway", name:"Devlok Dhaba", type:"Highway Dhaba", veg:"Veg", address:"Near Devprayag, NH-58, Uttarakhand 249301", lat:30.1453, lng:78.6006, specialty:"Simple Pahadi food at the Ganga sangam point. Aloo ke gutke, kafuli, and chai.", mustTry:"Aloo ke Gutke, Kafuli, Ginger Chai", highway:true, note:"At Devprayag where Alaknanda meets Bhagirathi. Sacred location. Food is basic and honest." },
  // SOUTH INDIA
  { region:"South India", state:"Tamil Nadu", city:"Chennai", name:"Rayar's Mess", type:"South Indian", veg:"Non-Veg", address:"16, Kutchery Road, Mylapore, Chennai 600004", lat:13.0333, lng:80.2707, specialty:"Traditional Brahmin-style idli and filter coffee since 1940. Tiny room, no menu — they decide.", mustTry:"Idli, Sambar, Filter Coffee", highway:false, note:"Opens 6am. Closes by 9am. No menu — eat what is served. Cash only." },
  { region:"South India", state:"Tamil Nadu", city:"Chennai", name:"Murugan Idli Shop Matunga", type:"South Indian", veg:"Veg", address:"17, Gopal Street, West Mambalam, Chennai 600033", lat:13.0389, lng:80.2161, specialty:"Softest idlis in Chennai with a sambar that has a cult following.", mustTry:"Idli, Ghee Pongal, Vada", highway:false, note:"Opens 6am. Always packed. The sambar recipe is a closely guarded secret." },
  { region:"South India", state:"Tamil Nadu", city:"Chennai-Bengaluru Highway", name:"Junior Kuppanna Dhaba", type:"Highway Dhaba", veg:"Both", address:"NH-48, Vaniyambadi, Tamil Nadu 635751", lat:12.6833, lng:78.6167, specialty:"Famous Kongu Nadu mutton biryani and chicken kuzhambu on the highway.", mustTry:"Mutton Biryani, Chicken Kuzhambu, Parotta", highway:true, note:"On NH-48. Very popular highway stop between Chennai and Bengaluru." },
  { region:"South India", state:"Tamil Nadu", city:"Madurai", name:"Selvam Mess", type:"Non-Veg", veg:"Non-Veg", address:"Near Meenakshi Amman Temple East Tower, Madurai 625001", lat:9.9195, lng:78.1193, specialty:"Banana leaf meals with Chettinad-influenced curries. Temple town institution.", mustTry:"Kari Kuzhambu, Banana Leaf Meals", highway:false, note:"Inside the temple complex lanes. Very local. No tourists usually." },
  { region:"South India", state:"Tamil Nadu", city:"Chettinad Highway", name:"Annapoorna Mess", type:"Non-Veg", veg:"Both", address:"Near Karaikudi Bus Stand, Karaikudi, Tamil Nadu 630001", lat:10.0741, lng:78.7836, specialty:"Authentic Chettinad chicken curry and Seeraga Samba rice biryani.", mustTry:"Chettinad Chicken Curry, Kuzhi Paniyaram", highway:false, note:"Bus stand area. Very local crowd. Cheap and extraordinary." },
  { region:"South India", state:"Kerala", city:"Kochi", name:"Dhe Puttu", type:"South Indian", veg:"Both", address:"Cafe Dhe Puttu, Kaloor Junction, Kochi 682017", lat:10.0158, lng:76.3040, specialty:"Kerala puttu in 20+ varieties — sweet, spicy, masala. Unique Kerala breakfast concept.", mustTry:"Masala Puttu, Puttu with Egg Curry, Sweet Puttu", highway:false, note:"Modern take on traditional Kerala breakfast. Very popular with locals." },
  { region:"South India", state:"Kerala", city:"Kozhikode (Calicut)", name:"Paragon Restaurant", type:"Non-Veg", veg:"Both", address:"Kannur Road, near SM Street, Kozhikode 673001", lat:11.2577, lng:75.7797, specialty:"Malabar Biryani and Kozhikode Halwa. The original Malabar cuisine restaurant.", mustTry:"Malabar Biryani, Kozhikode Halwa, Karimeen", highway:false, note:"Kozhikode is different from Kerala's south — Malabar cuisine is unique and Paragon is its temple." },
  { region:"South India", state:"Kerala", city:"Thrissur-Palakkad Highway", name:"Nairs Mess Highway", type:"Highway Dhaba", veg:"Both", address:"NH-544, near Wadakkanchery, Thrissur, Kerala 680584", lat:10.6548, lng:76.3831, specialty:"Kerala meals on banana leaf with fish curry and rasam. Highway mess open all day.", mustTry:"Kerala Fish Curry Meals, Tapioca with Fish", highway:true, note:"On NH-544. Authentic Kerala meals served on banana leaf. Very cheap." },
  { region:"South India", state:"Karnataka", city:"Bengaluru", name:"SLV Tiffin Room", type:"South Indian", veg:"Veg", address:"7th Cross, Margosa Road, Malleshwaram, Bengaluru 560003", lat:12.9983, lng:77.5700, specialty:"Benne dosa and filter coffee since 1928. Hidden inside Malleshwaram lanes.", mustTry:"Benne Masala Dosa, Idli, Filter Coffee", highway:false, note:"Opens 7am sharp. Queue starts before 6:30am. Closes when sold out." },
  { region:"South India", state:"Karnataka", city:"Bengaluru-Mysuru Highway", name:"Kamat Lokaruchi", type:"Highway Dhaba", veg:"Veg", address:"NH-275, near Bidadi, Ramanagara, Karnataka 562109", lat:12.8008, lng:77.3900, specialty:"Karnataka Thali on highway with jowar roti, saaru, and seasonal palya.", mustTry:"Karnataka Thali, Jolada Rotti, Filter Coffee", highway:true, note:"On NH-275. Most popular Veg highway stop between Bengaluru and Mysuru." },
  { region:"South India", state:"Karnataka", city:"Udupi", name:"Sri Krishna Bhavan (original)", type:"South Indian", veg:"Veg", address:"Car Street, near Krishna Math, Udupi 576101", lat:13.3409, lng:74.7421, specialty:"The original Udupi-style meals and tiffin beside the Krishna Math temple.", mustTry:"Neer Dosa, Idli, Coconut Chutney", highway:false, note:"One of the oldest eateries in Udupi. Pilgrims eat here after temple." },
  // WEST INDIA
  { region:"West India", state:"Maharashtra", city:"Mumbai", name:"Khau Galli Dharavi", type:"Street Food", veg:"Both", address:"90 Feet Road, Dharavi, Mumbai 400017", lat:19.0420, lng:72.8540, specialty:"Dharavi's street food lane — misal pav, bhajias, and grilled corn unique to this community.", mustTry:"Misal Pav, Corn Bhajia, Batata Vada", highway:false, note:"Dharavi is safe to visit. The food here is made by the community for the community." },
  { region:"West India", state:"Maharashtra", city:"Mumbai", name:"Aaram Nagar Vada Pav Stall", type:"Street Food", veg:"Veg", address:"Aaram Nagar, Versova, Andheri West, Mumbai 400061", lat:19.1334, lng:72.8159, specialty:"Old school vada pav with homemade garlic and tamarind chutneys. Andheri's best kept secret.", mustTry:"Vada Pav with Garlic Chutney", highway:false, note:"Cart outside Versova market. Opens evening. Cash only." },
  { region:"West India", state:"Maharashtra", city:"Mumbai-Pune Highway", name:"Khopoli Dhaba Row", type:"Highway Dhaba", veg:"Both", address:"Near Khopoli Exit, Mumbai-Pune Expressway, Maharashtra 410203", lat:18.7726, lng:73.3417, specialty:"First major food stop on Mumbai-Pune expressway. Misal, vada pav, and chai.", mustTry:"Misal Pav, Vada Pav, Masala Chai", highway:true, note:"Exit at Khopoli on the expressway. Multiple dhabas side by side." },
  { region:"West India", state:"Maharashtra", city:"Pune", name:"Bedekar Misal", type:"Street Food", veg:"Veg", address:"1187/B, Sadashiv Peth, near Kumthekar Bridge, Pune 411030", lat:18.5138, lng:73.8505, specialty:"Pune's most debated best misal. Spicy, dry-ish rassa, thick farsan.", mustTry:"Misal Pav", highway:false, note:"Very small. Cash only. Queues out the door on weekends. Opens 7am." },
  { region:"West India", state:"Maharashtra", city:"Nashik-Mumbai Highway", name:"Patil Dhaba Igatpuri", type:"Highway Dhaba", veg:"Both", address:"Near Igatpuri, NH-3, Nashik, Maharashtra 422403", lat:19.6945, lng:73.5594, specialty:"Post-Ghats highway dhaba. Varhadi mutton and zunka bhakar unique to this region.", mustTry:"Varhadi Mutton, Zunka Bhakar, Lassi", highway:true, note:"Just after Igatpuri Ghats on NH-3. Best stop on Mumbai-Nashik highway." },
  { region:"West India", state:"Gujarat", city:"Ahmedabad", name:"Manek Chowk Night Food Market", type:"Street Food", veg:"Veg", address:"Manek Chowk, near Jami Masjid, Ahmedabad 380001", lat:23.0262, lng:72.5871, specialty:"Daytime jewellery market becomes night food market after 9pm. Best Gujarati street food.", mustTry:"Sev Puri, Pav Bhaji, Falooda, Pani Puri", highway:false, note:"Opens only after 9pm. Closes 2am. Completely transforms from daytime." },
  { region:"West India", state:"Gujarat", city:"Vadodara", name:"Mandvi Ni Pol Khichdi", type:"Street Food", veg:"Veg", address:"Mandvi Ni Pol, Old City, Vadodara 390001", lat:22.3017, lng:73.1812, specialty:"100-year-old khichdi shop in Vadodara's old pol (lane) culture. Unique khichdi with kadhi.", mustTry:"Dal Khichdi, Kadhi, Papad", highway:false, note:"Inside old walled city lanes. Locals only. No boards." },
  { region:"West India", state:"Goa", city:"Goa", name:"Ritz Classic Panaji", type:"Non-Veg", veg:"Both", address:"Dr. D.D. Deshpande Road, near Don Bosco School, Panaji, Goa 403001", lat:15.4993, lng:73.8278, specialty:"Most authentic Goan food in Panaji. Fish curry, prawn dishes, Goan sausage pulao.", mustTry:"Fish Curry Rice, Prawn Balchao, Sorpotel", highway:false, note:"Very local. No tourist prices. The fish curry rice here is benchmark Goan." },
  { region:"West India", state:"Goa", city:"Goa Highway", name:"Cafe Bhonsle Highway Stop", type:"Highway Dhaba", veg:"Both", address:"NH-66, near Kundaim, North Goa 403115", lat:15.5167, lng:73.9500, specialty:"Highway Goan food — fish thali, prawn curry, and local Goa bread (poee).", mustTry:"Fish Thali, Prawn Curry, Poee", highway:true, note:"On NH-66. Truck drivers and locals. Very authentic Goan coastal food." },
  // EAST INDIA
  { region:"East India", state:"West Bengal", city:"Kolkata", name:"Anadi Cabin", type:"Bengali", veg:"Non-Veg", address:"54 Bonomali Sarkar Street, Bowbazar, Kolkata 700012", lat:22.5728, lng:88.3592, specialty:"Mughlai paratha and egg devil since 1935. Kolkata's original greasy spoon.", mustTry:"Mughlai Paratha, Egg Devil, Chicken Stew", highway:false, note:"Tiny cabin. Cash only. This is where Kolkata's Mughlai paratha tradition started." },
  { region:"East India", state:"West Bengal", city:"Kolkata", name:"Nizam's Kathi Roll", type:"Non-Veg", veg:"Non-Veg", address:"23/24 Hogg Street, New Market Area, Kolkata 700087", lat:22.5604, lng:88.3512, specialty:"The original Kathi Roll. Invented here in 1932. Paratha wrapped around kebab.", mustTry:"Egg Chicken Kathi Roll, Double Egg Roll", highway:false, note:"Kathi Roll was invented at Nizam's. This is the original shop. Many imitators exist." },
  { region:"East India", state:"West Bengal", city:"Kolkata-Durgapur Highway", name:"Purulia Dhaba", type:"Highway Dhaba", veg:"Both", address:"NH-2, near Panagarh, Burdwan, West Bengal 713148", lat:23.4281, lng:87.4264, specialty:"Bengali highway food — luchi-alur dom, mustard fish, and mishti doi.", mustTry:"Luchi Alur Dom, Mustard Fish, Mishti Doi", highway:true, note:"On NH-2 toward Durgapur. Classic Bengali highway stop." },
  { region:"East India", state:"Odisha", city:"Puri", name:"Wildgrass Restaurant", type:"Odia", veg:"Both", address:"VIP Road, Chakra Tirtha Road, Puri 752001", lat:19.8006, lng:85.8310, specialty:"Traditional Odia thali with dalma, santula, macha besara in proper setting.", mustTry:"Odia Thali, Dalma, Macha Besara, Pakhala", highway:false, note:"Best place in Puri to try authentic Odia cuisine properly served." },
  { region:"East India", state:"Odisha", city:"Bhubaneswar-Puri Highway", name:"Hare Krishna Dhaba", type:"Highway Dhaba", veg:"Veg", address:"NH-316, near Pipli, Puri 752103", lat:19.9641, lng:85.6981, specialty:"Pure Veg Odia highway dhaba near the famous Pipli applique village.", mustTry:"Dalma, Khichdi, Pakhala", highway:true, note:"On NH-316. Near Pipli craft village. Great Odia vegetarian food." },
  { region:"East India", state:"Bihar", city:"Patna", name:"Haji Saheb Biryani", type:"Non-Veg", veg:"Non-Veg", address:"Near Patna Junction, Frazer Road, Patna 800001", lat:25.6122, lng:85.1395, specialty:"Patna style biryani — different from Lucknow or Hyderabad. Less spiced, more aromatic.", mustTry:"Patna Biryani, Shami Kebab", highway:false, note:"Near railway station. Generations of biryani makers. Very local." },
  { region:"East India", state:"Bihar", city:"Patna-Gaya Highway", name:"Litti Chokha Dhaba", type:"Highway Dhaba", veg:"Veg", address:"NH-83, near Jehanabad, Bihar 804417", lat:25.2100, lng:84.9900, specialty:"Original litti chokha cooked on coal in clay oven. Highway essential on this route.", mustTry:"Litti Chokha, Sattu Sharbat, Chokha", highway:true, note:"On NH-83 toward Gaya. The litti here is coal-roasted, not baked — completely different taste." },
  // NORTHEAST
  { region:"Northeast India", state:"Assam", city:"Guwahati", name:"Paradise Restaurant", type:"Non-Veg", veg:"Both", address:"AT Road, Ulubari, Guwahati 781007", lat:26.1754, lng:91.7529, specialty:"Assamese thali with masor tenga, duck curry, and bamboo shoot preparations.", mustTry:"Masor Tenga, Duck Curry, Bamboo Shoot Pork", highway:false, note:"Most loved Assamese cuisine restaurant in Guwahati among locals." },
  { region:"Northeast India", state:"Meghalaya", city:"Shillong", name:"Trattoria Restaurant", type:"Non-Veg", veg:"Both", address:"Police Bazar, Shillong 793001", lat:25.5744, lng:91.8801, specialty:"Jadoh and doh khlieh at its best. The most loved Khasi food restaurant in Shillong.", mustTry:"Jadoh, Doh Khlieh, Doh Neiiong", highway:false, note:"Police Bazar area. Locals favourite. The rice-meat jadoh here is definitive." },
  { region:"Northeast India", state:"Sikkim", city:"Gangtok", name:"Taste of Tibet", type:"Tibetan", veg:"Both", address:"MG Marg, Gangtok 737101", lat:27.3315, lng:88.6138, specialty:"Authentic Tibetan thukpa, momos, and thenthuk. The best in Gangtok.", mustTry:"Thukpa, Steam Momos, Thenthuk, Phagshapa", highway:false, note:"On the main MG Marg. Best Tibetan food in Sikkim's capital." },
  { region:"Northeast India", state:"Assam", city:"Kaziranga Highway", name:"Hornbill Dhaba", type:"Highway Dhaba", veg:"Both", address:"NH-715, near Kohora, Kaziranga, Assam 785609", lat:26.5700, lng:93.1700, specialty:"Assamese food at the Kaziranga junction. Smoked pork and rice after safari.", mustTry:"Smoked Pork, Khar, Pitha", highway:true, note:"On NH-715 near Kaziranga NP entrance. After safari food stop." },
  // CENTRAL INDIA
  { region:"Central India", state:"Madhya Pradesh", city:"Bhopal", name:"Manohar Dairy and Restaurant", type:"Both", veg:"Veg", address:"6, Hamidia Road, near Hamidia Hospital, Bhopal 462001", lat:23.2688, lng:77.4093, specialty:"Bhopal poha and jalebi for breakfast since 1958. Most loved morning spot in Bhopal.", mustTry:"Poha Jalebi, Shikanji, Rabri", highway:false, note:"Opens 6am. The poha here is drier and spicier than other styles." },
  { region:"Central India", state:"Madhya Pradesh", city:"Indore", name:"Sarafa Bazaar Night Market", type:"Street Food", veg:"Veg", address:"Sarafa Bazaar, near Rajwada, Indore 452001", lat:22.7179, lng:75.8597, specialty:"Indore's legendary night street food market. Opens after 10pm when jewellery shops close. India's best street food city.", mustTry:"Garadu Chaat, Shahi Shikanji, Poha Jalebi, Bhutte ka Kees", highway:false, note:"Indore is India's cleanest city and best street food city. Sarafa is the heart of it." },
  { region:"Central India", state:"Madhya Pradesh", city:"Bhopal-Nagpur Highway", name:"Vindhyachal Dhaba", type:"Highway Dhaba", veg:"Both", address:"NH-46, near Itarsi, Madhya Pradesh 461111", lat:22.6147, lng:77.7644, specialty:"MP-style dal bafla and bhopal nihari on highway. Rare combination.", mustTry:"Dal Bafla, Nihari, Lassi", highway:true, note:"On NH-46. Between Bhopal and Nagpur. Good rest stop." },
  { region:"Central India", state:"Chhattisgarh", city:"Raipur", name:"Bastar Haat Food Stalls", type:"Tribal Food", veg:"Both", address:"Near Bastar Haat, Jagdalpur, Chhattisgarh 494001", lat:19.0760, lng:82.0287, specialty:"Tribal forest food — mahua rotis, bamboo shoot sabzi, jungle mushroom curry. Unique in India.", mustTry:"Chila, Bamboo Shoot Sabzi, Mahua Roti", highway:false, note:"Bastar Haat happens on specific weekly market days. Check local schedule." },
];

const PLACES = [
  { region:"North India", state:"Rajasthan", city:"Jaipur", food:["Dal Baati Churma","Ghewar","Pyaaz Kachori","Laal Maas","Mirchi Bada"], famous:"Pink City · Rajput heritage · gem trade", attractions:["Amber Fort","Hawa Mahal","City Palace","Jantar Mantar UNESCO","Nahargarh Fort"], culture:["Teej Festival","Block printing","Kathputli puppetry"], note:"UNESCO World Heritage City." },
  { region:"North India", state:"Uttar Pradesh", city:"Agra", food:["Petha","Bedai","Jalebi","Mughlai Biryani"], famous:"Taj Mahal · Mughal capital", attractions:["Taj Mahal UNESCO","Agra Fort UNESCO","Fatehpur Sikri UNESCO"], culture:["Taj Mahotsav","Marble inlay"], note:"Taj Mahal is one of Seven Wonders of the World." },
  { region:"North India", state:"Uttar Pradesh", city:"Varanasi", food:["Banarasi Paan","Tamatar Chaat","Thandai","Rabri"], famous:"Oldest living city · Holiest Hindu city · Ganga Ghats", attractions:["Dashashwamedh Ghat","Kashi Vishwanath Temple","Sarnath"], culture:["Ganga Aarti daily","Dev Deepawali","Banarasi silk GI tag"], note:"Working cremation city and living university of Hindu philosophy." },
  { region:"North India", state:"Uttar Pradesh", city:"Lucknow", food:["Tunday Kebab","Lucknawi Biryani","Nihari","Kulfi"], famous:"City of Nawabs · Awadhi cuisine · Chikankari", attractions:["Bara Imambara","Chota Imambara","Rumi Darwaza"], culture:["Chikankari embroidery GI tag","Nawabi culture"], note:"Awadhi dum cooking invented here." },
  { region:"North India", state:"Punjab", city:"Amritsar", food:["Amritsari Kulcha","Amritsari Fish Fry","Lassi","Jalebi"], famous:"Golden Temple · Holiest Sikh site · Jallianwala Bagh", attractions:["Golden Temple","Jallianwala Bagh","Wagah Border"], culture:["Lohri","Baisakhi","Langar tradition","Bhangra"], note:"Golden Temple serves langar to 100000 plus people daily." },
  { region:"North India", state:"Delhi", city:"Old Delhi and New Delhi", food:["Chole Bhature","Butter Chicken","Paranthe Wali Gali","Nihari"], famous:"National capital · Mughal and colonial heritage · Street food capital", attractions:["Red Fort UNESCO","Qutub Minar UNESCO","Humayun Tomb UNESCO","India Gate"], culture:["Republic Day Parade","Qawwali at Nizamuddin"], note:"Butter Chicken reportedly invented at Moti Mahal Daryaganj." },
  { region:"North India", state:"Himachal Pradesh", city:"Manali", food:["Sidu","Trout curry","Chha Gosht"], famous:"Adventure sports · Himalayan gateway · Rohtang Pass", attractions:["Rohtang Pass","Solang Valley","Hadimba Temple"], culture:["Kullu Dussehra","Tibetan Buddhist monasteries"], note:"Rohtang now connected via Atal Tunnel." },
  { region:"North India", state:"Uttarakhand", city:"Rishikesh", food:["Choila","Singori"], famous:"Yoga capital of world · Adventure sports · Beatles ashram", attractions:["Lakshman Jhula","Ram Jhula","Beatles Ashram"], culture:["International Yoga Festival","White water rafting"], note:"World's highest concentration of yoga ashrams." },
  { region:"South India", state:"Tamil Nadu", city:"Chennai", food:["Filter Coffee","Idli Sambar","Dosa","Rasam"], famous:"Detroit of India · Dravidian culture · Classical arts · IT hub", attractions:["Marina Beach world 2nd longest","Kapaleeshwarar Temple","Fort St George"], culture:["Bharatanatyam","Carnatic music","Chennai Music Season","Pongal"], note:"Marina Beach stretches 13 km." },
  { region:"South India", state:"Tamil Nadu", city:"Madurai", food:["Madurai Kari Dosa","Jigarthanda","Parotta Salna"], famous:"Temple city · Meenakshi Amman Temple · 2500 years old", attractions:["Meenakshi Amman Temple","Thirumalai Nayakkar Palace"], culture:["Chithirai Festival","Jallikattu"], note:"Meenakshi Temple has 14 gopurams and 33000 sculptures." },
  { region:"South India", state:"Kerala", city:"Kochi", food:["Karimeen Pollichathu","Prawn Moilee","Duck Roast","Beef Fry"], famous:"Queen of Arabian Sea · Historic spice port", attractions:["Fort Kochi Chinese Fishing Nets","Mattancherry Palace","Paradesi Synagogue"], culture:["Kochi Muziris Biennale","Snake Boat Races"], note:"Asia's oldest synagogue from 1568." },
  { region:"South India", state:"Kerala", city:"Alleppey", food:["Karimeen Pollichathu","Crab Curry"], famous:"Venice of the East · Houseboat capital · Backwaters", attractions:["Vembanad Lake","Nehru Trophy Boat Race venue"], culture:["Nehru Trophy Snake Boat Race August","Houseboat tourism"], note:"Kerala backwaters span 900 km." },
  { region:"South India", state:"Karnataka", city:"Bengaluru", food:["Masala Dosa MTR origin","Filter Coffee","Benne Dose","Ragi Mudde"], famous:"Silicon Valley of India · Startup ecosystem · IT capital", attractions:["Lalbagh Botanical Garden","Cubbon Park"], culture:["Ugadi","Rajyotsava","Yakshagana theatre"], note:"MTR credited with inventing Masala Dosa." },
  { region:"South India", state:"Karnataka", city:"Mysuru", food:["Mysore Pak GI tag","Mysore Masala Dosa","Mosaranna"], famous:"City of Palaces · Silk · Sandalwood · Yoga · Dasara", attractions:["Mysore Palace","Chamundeshwari Temple","Brindavan Gardens"], culture:["Dasara 10-day royal procession","Mysore silk GI tag"], note:"Mysore Pak invented in Mysore Palace kitchens around 1935." },
  { region:"South India", state:"Telangana", city:"Hyderabad", food:["Hyderabadi Dum Biryani GI tag","Haleem GI tag","Irani Chai","Osmania Biscuits"], famous:"City of Nizams · Biryani capital · Pearl trading · IT hub", attractions:["Charminar","Golconda Fort","Salar Jung Museum"], culture:["Bonalu festival","Bathukamma","Irani cafe culture"], note:"Biryani and Haleem both have GI tags." },
  { region:"West India", state:"Maharashtra", city:"Mumbai", food:["Vada Pav","Pav Bhaji","Bhel Puri","Misal Pav","Bombay Duck fry"], famous:"Financial capital · Bollywood · Colonial heritage", attractions:["Gateway of India","Marine Drive","Elephanta Caves UNESCO","CST UNESCO"], culture:["Ganesh Chaturthi biggest in India","Bollywood","Dabbawalas"], note:"Ganesh Chaturthi sees 150000 idol immersions." },
  { region:"West India", state:"Maharashtra", city:"Pune", food:["Misal Pav","Mastani","Puran Poli"], famous:"Oxford of the East · Peshwa Maratha capital · IT hub", attractions:["Shaniwar Wada","Aga Khan Palace","Sinhagad Fort"], culture:["Ganesh Chaturthi","Lavani dance","Tamasha theatre"], note:"Osho Foundation attracts thousands of international visitors." },
  { region:"West India", state:"Gujarat", city:"Ahmedabad", food:["Dhokla","Khandvi","Fafda Jalebi","Undhiyu","Thepla"], famous:"First UNESCO World Heritage City in India · Gandhis Sabarmati Ashram", attractions:["Sabarmati Ashram","Adalaj Stepwell","Sidi Saiyyed Mosque"], culture:["Navratri Garba UNESCO","Uttarayan Kite Festival"], note:"India's first UNESCO World Heritage City." },
  { region:"West India", state:"Goa", city:"North Goa", food:["Goan Fish Curry","Prawn Balchao","Bebinca","Sorpotel","Vindaloo","Feni"], famous:"Beach tourism · Portuguese heritage · Nightlife", attractions:["Bom Jesus Basilica UNESCO","Fort Aguada","Calangute Baga beaches","Dudhsagar Falls"], culture:["Goa Carnival","Shigmo festival","Mando music"], note:"Portuguese colony until 1961 last European colony in India." },
  { region:"East India", state:"West Bengal", city:"Kolkata", food:["Rosogolla GI tag","Sandesh","Mishti Doi","Kosha Mangsho","Hilsa fish in mustard","Kati Roll","Phuchka"], famous:"Cultural capital · Nobel laureate city · Colonial heritage", attractions:["Victoria Memorial","Howrah Bridge","Kalighat Temple","Indian Museum"], culture:["Durga Puja UNESCO","Tagore legacy Nobel 1913","Baul folk music"], note:"Durga Puja has 45000 pandals and is UNESCO listed." },
  { region:"East India", state:"West Bengal", city:"Darjeeling", food:["Darjeeling First Flush Tea GI tag","Momos","Thukpa"], famous:"Queen of Hills · World's finest teas · UNESCO toy train", attractions:["Tiger Hill sunrise","Darjeeling Himalayan Railway UNESCO","Happy Valley Tea Estate"], culture:["Gorkha community heritage","Lepcha tribe","Losar"], note:"First Flush is among world's most expensive teas." },
  { region:"East India", state:"Odisha", city:"Puri", food:["Khechudi","Dalma","Chhena Poda","Rasagola","Malpua"], famous:"Jagannath Temple · Rath Yatra world's largest chariot festival", attractions:["Jagannath Temple","Puri Beach","Chilika Lake"], culture:["Rath Yatra UNESCO","Odissi dance origin"], note:"Rath Yatra gave English the word juggernaut." },
  { region:"East India", state:"Bihar", city:"Bodh Gaya", food:["Simple vegetarian","Tibetan Thukpa"], famous:"Where Buddha attained enlightenment · Holiest Buddhist site", attractions:["Mahabodhi Temple UNESCO","Bodhi Tree","Giant Buddha statue"], culture:["Buddha Jayanti","International Buddhist pilgrimage"], note:"Most important Buddhist pilgrimage site in the world." },
  { region:"Northeast India", state:"Assam", city:"Guwahati", food:["Masor Tenga","Duck Curry","Pork with bamboo shoots","Khar"], famous:"Gateway to Northeast · Kamakhya Temple · Brahmaputra · Tea and silk", attractions:["Kamakhya Temple","Umananda Island Temple"], culture:["Bihu UNESCO nominee","Assam Muga silk GI tag","Sattriya dance UNESCO"], note:"Muga silk produced only in Assam world's rarest commercial silk." },
  { region:"Northeast India", state:"Meghalaya", city:"Shillong", food:["Jadoh","Doh Khlieh","Tungrymbai"], famous:"Scotland of the East · Rock music capital · Matrilineal society", attractions:["Don Bosco Museum","Ward's Lake","Umiam Lake"], culture:["Khasi matrilineal society","Nongkrem dance","Wangala festival"], note:"Highest density of rock bands per capita of any Indian city." },
  { region:"Northeast India", state:"Sikkim", city:"Gangtok", food:["Momos","Thukpa","Phagshapa","Sel Roti","Chang"], famous:"Himalayan Buddhist kingdom · First fully organic state · Kanchenjunga", attractions:["Rumtek Monastery","Nathu La Pass","Tsomgo Lake"], culture:["Losar","Saga Dawa","Lepcha indigenous tribe"], note:"First Indian state to declare 100% organic farming." },
  { region:"Central India", state:"Madhya Pradesh", city:"Khajuraho", food:["Dal Bafla"], famous:"Chandela dynasty temples with erotic sculptures · UNESCO World Heritage", attractions:["Khajuraho Temples Western Group UNESCO","Eastern Group Jain"], culture:["Khajuraho Dance Festival February"], note:"Erotic sculptures are only 10 percent of carvings rest is religious iconography." },
  { region:"Union Territories", state:"Jammu and Kashmir", city:"Srinagar", food:["Rogan Josh GI tag","Yakhni","Gushtaba","Kahwa","Sheer Chai"], famous:"Dal Lake · Paradise on Earth · Wazwan feast · Pashmina shawls", attractions:["Dal Lake Shikara rides","Shalimar Bagh","Nishat Bagh","Gulmarg skiing"], culture:["Wazwan 36-dish feast","Pashmina shawl GI tag","Sufi music"], note:"Kashmiri Pashmina from Changthangi goat fiber at 4000m altitude." },
  { region:"Union Territories", state:"Ladakh", city:"Leh", food:["Thukpa","Skyu","Tsampa","Butter tea","Chang"], famous:"Cold desert · Buddhist capital · Pangong Lake · Khardung La", attractions:["Pangong Tso","Thiksey Monastery","Hemis Monastery","Khardung La Pass"], culture:["Hemis Festival","Losar","Ladakhi archery"], note:"Hemis Festival displays world's largest Thangka painting once every 12 years." },
  { region:"Union Territories", state:"Puducherry", city:"Puducherry", food:["French crepes","Pondicherry fish curry","Avial","Filter coffee"], famous:"French colonial heritage · Sri Aurobindo Ashram · Auroville", attractions:["Sri Aurobindo Ashram","Auroville","White Town French Quarter","Promenade Beach"], culture:["Auroville 50 plus nationalities","Integral Yoga","French-Tamil cultural fusion"], note:"Auroville governed by UNESCO charter." },
];

const RESTAURANTS = [
  { state:"Delhi", city:"Old Delhi", name:"Karim's", address:"Near Jama Masjid, 16 Gali Kababian, Old Delhi 110006", dishes:"Seekh Kebab, Mutton Korma, Biryani", type:"Iconic / Legacy", note:"Est. 1913 — most legendary Mughlai restaurant in India.", rating:5 },
  { state:"Delhi", city:"New Delhi", name:"Bukhara ITC Maurya", address:"ITC Maurya Hotel, Sardar Patel Marg, New Delhi 110021", dishes:"Dal Bukhara, Kebabs, Sikandari Raan", type:"Fine Dining", note:"Ranked one of Asia's finest restaurants for 35 plus years.", rating:5 },
  { state:"Delhi", city:"New Delhi", name:"Sita Ram Diwan Chand", address:"243 Chitli Qabar, Paharganj, New Delhi 110055", dishes:"Chole Bhature", type:"Street / Dhaba", note:"Best Chole Bhature in Delhi by consensus. Opens 8am. Cash only.", rating:5 },
  { state:"Uttar Pradesh", city:"Varanasi", name:"Kashi Chat Bhandar", address:"Thatheri Bazar, near Vishwanath Gali, Varanasi 221001", dishes:"Tamatar Chaat, Dahi Bhalla", type:"Street / Dhaba", note:"Most iconic chaat shop in Varanasi.", rating:5 },
  { state:"Uttar Pradesh", city:"Varanasi", name:"Blue Lassi Shop", address:"Near Vishwanath Gali, Varanasi 221001", dishes:"Lassi in clay pots, fruit and dry fruit varieties", type:"Heritage Eatery", note:"100 plus year old clay pot lassi shop.", rating:5 },
  { state:"Uttar Pradesh", city:"Lucknow", name:"Tunday Kababi Original", address:"Aminabad, Lucknow 226018", dishes:"Galouti Kebab original recipe with 160 spices", type:"Heritage Eatery", note:"Est. 1905 — over 100 years old.", rating:5 },
  { state:"Punjab", city:"Amritsar", name:"Kesar Da Dhaba", address:"Near Telephone Exchange, Shastri Market, Amritsar 143001", dishes:"Makki di Roti, Sarson da Saag, Dal Makhani", type:"Heritage Eatery", note:"Est. 1916. Over 100 years old.", rating:5 },
  { state:"Punjab", city:"Amritsar", name:"Kulcha Land", address:"Ranjit Avenue, Amritsar 143001", dishes:"Amritsari Kulcha butter stuffed many varieties", type:"Heritage Eatery", note:"Most celebrated kulcha spot in Amritsar.", rating:5 },
  { state:"Rajasthan", city:"Jaipur", name:"Laxmi Mishtan Bhandar LMB", address:"Johari Bazaar, Jaipur 302003", dishes:"Rajasthani thali, Ghewar, Pyaaz Kachori", type:"Heritage Eatery", note:"Est. 1954. Most iconic thali restaurant in Jaipur.", rating:5 },
  { state:"Maharashtra", city:"Mumbai", name:"Britannia and Co", address:"Wakefield House, 11 Sprott Road, Ballard Estate, Fort, Mumbai 400001", dishes:"Berry Pulao, Dhansak, Mutton Salli", type:"Heritage Eatery", note:"Est. 1923 Parsi institution. Closed Sundays. Lunch only.", rating:5 },
  { state:"Maharashtra", city:"Mumbai", name:"Bademiya", address:"Tulloch Road, Apollo Bunder, Colaba, Mumbai 400001", dishes:"Seekh Kebab, Chicken Tikka, Baida Roti", type:"Street / Dhaba", note:"Mumbai street food institution since 1946. Open late night.", rating:4 },
  { state:"Maharashtra", city:"Mumbai", name:"Leopold Cafe", address:"S.B. Singh Road, Colaba Causeway, Colaba, Mumbai 400001", dishes:"Continental, Indian, beer", type:"Heritage Eatery", note:"Est. 1871. Survived 2008 Mumbai attacks.", rating:4 },
  { state:"Gujarat", city:"Ahmedabad", name:"Agashiye House of MG", address:"House of MG, Opposite Sidi Saiyyed Mosque, Ahmedabad 380001", dishes:"Gujarati thali changes daily", type:"Fine Dining", note:"India's best rotating Gujarati thali. Book ahead.", rating:5 },
  { state:"West Bengal", city:"Kolkata", name:"Peter Cat", address:"18 Park Street, Kolkata 700016", dishes:"Chelo Kebab, sizzlers, Continental", type:"Heritage Eatery", note:"Est. 1975. Legendary Chelo Kebab.", rating:5 },
  { state:"West Bengal", city:"Kolkata", name:"Mocambo", address:"25B Park Street, Kolkata 700016", dishes:"Devilled Crab, Chicken a la Kiev, sizzlers", type:"Heritage Eatery", note:"Est. 1956. Park Street institution.", rating:5 },
  { state:"West Bengal", city:"Kolkata", name:"Flury's", address:"18 Park Street, Kolkata 700016", dishes:"Pastries, tea, breakfast, rum balls, plum cake", type:"Cafe / Bakery", note:"Est. 1927 by Swiss couple. Kolkata's most famous bakery.", rating:5 },
  { state:"West Bengal", city:"Darjeeling", name:"Glenary's", address:"Nehru Road, Darjeeling 734101", dishes:"Darjeeling tea, English breakfast, pastries", type:"Cafe / Bakery", note:"Est. 1935. Most iconic cafe in Darjeeling.", rating:5 },
  { state:"Tamil Nadu", city:"Chennai", name:"Saravana Bhavan", address:"293 Rangarajapuram Main Road, Kodambakkam, Chennai 600024", dishes:"Dosa, Idli Sambar, Pongal", type:"Heritage Eatery", note:"Est. 1981. Now in 20 plus countries.", rating:5 },
  { state:"Karnataka", city:"Bengaluru", name:"MTR Mavalli Tiffin Rooms", address:"14 Lalbagh Road, Mavalli, Basavanagudi, Bengaluru 560004", dishes:"Masala Dosa inventor, Rava Idly inventor, filter coffee", type:"Heritage Eatery", note:"Est. 1924. MTR invented Masala Dosa.", rating:5 },
  { state:"Karnataka", city:"Bengaluru", name:"Vidyarthi Bhavan", address:"32 Gandhi Bazar Main Road, Basavanagudi, Bengaluru 560004", dishes:"Masala Dosa, Vada old-school South Indian", type:"Heritage Eatery", note:"Est. 1943. Perpetual queues on weekends.", rating:5 },
  { state:"Telangana", city:"Hyderabad", name:"Cafe Bahar Hyderguda", address:"4-1-1174/1, King Koti Road, Hyderguda, Hyderabad 500029", dishes:"Hyderabadi Dum Biryani, Irani Chai, Kebabs", type:"Street / Dhaba", note:"Hyderabad's most legendary biryani.", rating:5 },
  { state:"Telangana", city:"Hyderabad", name:"Hotel Shadab Old City", address:"Ghansi Bazar, Near Charminar, Hyderabad 500002", dishes:"Hyderabadi Biryani, Haleem, Paya", type:"Heritage Eatery", note:"Near Charminar. Authentic Old City experience.", rating:5 },
  { state:"Telangana", city:"Hyderabad", name:"Nimrah Cafe Charminar", address:"Near Charminar, Old City, Hyderabad 500002", dishes:"Irani Chai, Osmania Biscuits", type:"Street / Dhaba", note:"Most iconic Irani chai experience in Hyderabad.", rating:5 },
  { state:"Kerala", city:"Kochi", name:"The Rice Boat Taj Malabar", address:"Willingdon Island, Kochi 682009", dishes:"Kerala seafood, Karimeen Pollichathu, Prawn Moilee", type:"Fine Dining", note:"Boat-shaped design overlooking harbor.", rating:5 },
  { state:"Kerala", city:"Kochi", name:"Kashi Art Cafe", address:"Burgher Street, Fort Kochi 682001", dishes:"Western breakfast, banana pancakes, fresh juices", type:"Cafe / Bakery", note:"Most loved cafe in Fort Kochi.", rating:5 },
  { state:"Jammu and Kashmir", city:"Srinagar", name:"Ahdoos Restaurant", address:"Residency Road, Lal Chowk, Srinagar 190001", dishes:"Wazwan, Rogan Josh, Gushtaba, Yakhni", type:"Heritage Eatery", note:"Most famous restaurant for authentic Wazwan. Est. 1918.", rating:5 },
];

const REGIONS = ["All","North India","South India","West India","East India","Northeast India","Central India","Union Territories"];
const COLORS = {"North India":"#C2410C","South India":"#0891B2","West India":"#7C3AED","East India":"#047857","Northeast India":"#B45309","Central India":"#BE185D","Union Territories":"#374151"};
const TYPE_COLORS = {"Street / Dhaba":"#F59E0B","Fine Dining":"#8B5CF6","Heritage Eatery":"#EF4444","Iconic / Legacy":"#EC4899","Cafe / Bakery":"#10B981"};
const VEG_COLORS = {"Veg":"#16A34A","Non-Veg":"#DC2626","Both":"#D97706"};
const GEM_TYPE_COLORS = {"Highway Dhaba":"#EA580C","Street Food":"#0891B2","Non-Veg":"#DC2626","Sweet / Dessert":"#9333EA","South Indian":"#0D9488","Punjabi":"#2563EB","Bengali":"#059669","Odia":"#7C3AED","Tibetan":"#6366F1","Tribal Food":"#B45309","Both":"#D97706"};

function Stars({n}){return <span style={{color:"#F59E0B",fontSize:13}}>{"★".repeat(n)}{"☆".repeat(5-n)}</span>;}

function openMaps(lat,lng,name){
  const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${encodeURIComponent(name)}`;
  window.open(url,"_blank");
}

function VegBadge({type}){
  const c = VEG_COLORS[type]||"#374151";
  const emoji = type==="Veg"?"🟢":type==="Non-Veg"?"🔴":"🟡";
  return <span style={{fontSize:10,fontWeight:700,color:c,background:c+"15",padding:"2px 8px",borderRadius:99,marginLeft:6}}>{emoji} {type}</span>;
}

function GemCard({g,onClick}){
  const c = GEM_TYPE_COLORS[g.type]||"#374151";
  return(
    <div onClick={onClick} style={{background:"#fff",borderRadius:14,overflow:"hidden",boxShadow:"0 2px 10px rgba(0,0,0,0.07)",marginBottom:12,cursor:"pointer",border:"1px solid #F1F5F9"}}>
      <div style={{height:5,background:g.highway?"repeating-linear-gradient(90deg,#F59E0B 0px,#F59E0B 10px,#1A1A2E 10px,#1A1A2E 20px)":c}}/>
      <div style={{padding:"13px 15px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
          <div style={{flex:1,paddingRight:8}}>
            <div style={{fontSize:15,fontWeight:700,color:"#0F172A"}}>{g.name}</div>
            <div style={{fontSize:11,color:"#64748B",marginTop:1}}>{g.city} · {g.state}</div>
          </div>
          <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:3}}>
            {g.highway&&<span style={{fontSize:10,fontWeight:700,color:"#F59E0B",background:"#FEF3C7",padding:"2px 7px",borderRadius:99}}>🛣 Highway</span>}
            <VegBadge type={g.veg}/>
          </div>
        </div>
        <div style={{fontSize:12,color:"#475569",marginBottom:8,lineHeight:1.5}}>{g.specialty.substring(0,80)}{g.specialty.length>80?"...":""}</div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <span style={{fontSize:11,background:c,color:"#fff",padding:"2px 9px",borderRadius:99,fontWeight:600}}>{g.type}</span>
          <button onClick={e=>{e.stopPropagation();openMaps(g.lat,g.lng,g.name);}} style={{background:"#10B981",border:"none",borderRadius:8,color:"#fff",fontSize:11,fontWeight:700,padding:"5px 12px",cursor:"pointer"}}>📍 Directions</button>
        </div>
      </div>
    </div>
  );
}

function GemDetail({g,onClose}){
  const c = GEM_TYPE_COLORS[g.type]||"#374151";
  return(
    <div style={{position:"fixed",inset:0,zIndex:100,background:"#fff",overflowY:"auto"}}>
      <div style={{background:g.highway?"linear-gradient(135deg,#92400E,#F59E0B)":c,padding:"20px 20px 28px"}}>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:99,color:"#fff",fontSize:14,fontWeight:600,padding:"6px 14px",cursor:"pointer",marginBottom:16}}>Back</button>
        {g.highway&&<div style={{fontSize:10,fontWeight:700,color:"#FEF3C7",letterSpacing:2,textTransform:"uppercase",marginBottom:6}}>Highway Stop</div>}
        <div style={{fontSize:22,fontWeight:800,color:"#fff"}}>{g.name}</div>
        <div style={{fontSize:13,color:"rgba(255,255,255,0.85)",marginTop:4}}>{g.city} · {g.state}</div>
        <VegBadge type={g.veg}/>
      </div>
      <div style={{padding:"18px 16px"}}>
        <button onClick={()=>openMaps(g.lat,g.lng,g.name)} style={{width:"100%",background:"#10B981",border:"none",borderRadius:12,color:"#fff",fontSize:14,fontWeight:700,padding:"14px",cursor:"pointer",marginBottom:16,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
          <span>📍</span> Open in Google Maps for Directions
        </button>
        <div style={{background:"#F8FAFC",borderRadius:12,padding:"13px 15px",marginBottom:14}}>
          <div style={{fontSize:11,fontWeight:700,color:"#94A3B8",letterSpacing:1.5,textTransform:"uppercase",marginBottom:5}}>Address</div>
          <div style={{fontSize:13,color:"#1E293B",lineHeight:1.6}}>{g.address}</div>
        </div>
        <div style={{background:"#FFFBEB",borderRadius:12,padding:"13px 15px",marginBottom:14}}>
          <div style={{fontSize:11,fontWeight:700,color:"#92400E",letterSpacing:1.5,textTransform:"uppercase",marginBottom:5}}>What Makes It Special</div>
          <div style={{fontSize:14,color:"#1E293B",lineHeight:1.6}}>{g.specialty}</div>
        </div>
        <div style={{background:"#F0FDF4",borderRadius:12,padding:"13px 15px",marginBottom:14,border:"2px solid #86EFAC"}}>
          <div style={{fontSize:11,fontWeight:700,color:"#15803D",letterSpacing:1.5,textTransform:"uppercase",marginBottom:7}}>Must Try</div>
          <div style={{fontSize:15,color:"#14532D",fontWeight:700}}>{g.mustTry}</div>
        </div>
        {g.note&&<div style={{background:c+"12",borderLeft:"3px solid "+c,borderRadius:"0 8px 8px 0",padding:"11px 13px"}}>
          <div style={{fontSize:11,fontWeight:700,color:"#94A3B8",letterSpacing:1.5,textTransform:"uppercase",marginBottom:4}}>Local Tip</div>
          <div style={{fontSize:13,color:"#1E293B",lineHeight:1.6,fontStyle:"italic"}}>{g.note}</div>
        </div>}
      </div>
    </div>
  );
}

function PlaceCard({p,onClick}){
  const c=COLORS[p.region]||"#374151";
  return(
    <div onClick={onClick} style={{background:"#fff",borderRadius:14,overflow:"hidden",boxShadow:"0 2px 10px rgba(0,0,0,0.07)",marginBottom:12,cursor:"pointer",border:"1px solid #F1F5F9"}}>
      <div style={{height:5,background:c}}/>
      <div style={{padding:"13px 15px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5}}>
          <div>
            <div style={{fontSize:17,fontWeight:700,color:"#0F172A"}}>{p.city}</div>
            <div style={{fontSize:12,color:"#64748B",marginTop:2}}>{p.state}</div>
          </div>
          <span style={{fontSize:10,fontWeight:700,color:c,background:c+"18",padding:"3px 9px",borderRadius:99,whiteSpace:"nowrap",marginLeft:8}}>{p.region}</span>
        </div>
        <div style={{fontSize:13,color:"#475569",marginBottom:9,lineHeight:1.5}}>{p.famous}</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
          {p.food.slice(0,3).map(f=><span key={f} style={{fontSize:11,background:"#FEF3C7",color:"#92400E",padding:"2px 8px",borderRadius:99,fontWeight:600}}>{f}</span>)}
          {p.food.length>3&&<span style={{fontSize:11,background:"#FEF3C7",color:"#92400E",padding:"2px 8px",borderRadius:99,fontWeight:600}}>+{p.food.length-3}</span>}
        </div>
      </div>
    </div>
  );
}

function PlaceDetail({p,onClose}){
  const c=COLORS[p.region]||"#374151";
  return(
    <div style={{position:"fixed",inset:0,zIndex:100,background:"#fff",overflowY:"auto"}}>
      <div style={{background:c,padding:"20px 20px 28px"}}>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:99,color:"#fff",fontSize:14,fontWeight:600,padding:"6px 14px",cursor:"pointer",marginBottom:16}}>Back</button>
        <div style={{fontSize:26,fontWeight:800,color:"#fff"}}>{p.city}</div>
        <div style={{fontSize:14,color:"rgba(255,255,255,0.8)",marginTop:4}}>{p.state}</div>
      </div>
      <div style={{padding:"18px 16px"}}>
        <div style={{background:"#F8FAFC",borderRadius:12,padding:"13px 15px",marginBottom:15}}>
          <div style={{fontSize:11,fontWeight:700,color:"#94A3B8",letterSpacing:1.5,textTransform:"uppercase",marginBottom:5}}>Famous For</div>
          <div style={{fontSize:14,color:"#1E293B",lineHeight:1.6}}>{p.famous}</div>
        </div>
        {p.note&&<div style={{background:c+"15",borderLeft:"3px solid "+c,borderRadius:"0 8px 8px 0",padding:"11px 13px",marginBottom:15}}><div style={{fontSize:13,color:"#1E293B",lineHeight:1.6,fontStyle:"italic"}}>{p.note}</div></div>}
        <div style={{marginBottom:18}}>
          <div style={{fontSize:12,fontWeight:700,color:c,letterSpacing:0.5,marginBottom:9,textTransform:"uppercase"}}>Food and Specialties</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:5}}>{p.food.map(f=><span key={f} style={{fontSize:12,background:"#FEF3C7",color:"#92400E",padding:"3px 10px",borderRadius:99,fontWeight:600}}>{f}</span>)}</div>
        </div>
        <div style={{marginBottom:18}}>
          <div style={{fontSize:12,fontWeight:700,color:c,letterSpacing:0.5,marginBottom:9,textTransform:"uppercase"}}>Must-See Attractions</div>
          {p.attractions.map((a,i)=><div key={i} style={{display:"flex",alignItems:"flex-start",marginBottom:7}}><span style={{color:c,marginRight:8,fontSize:14}}>◆</span><span style={{fontSize:14,color:"#1E293B",lineHeight:1.5}}>{a}</span></div>)}
        </div>
        <div style={{marginBottom:18}}>
          <div style={{fontSize:12,fontWeight:700,color:c,letterSpacing:0.5,marginBottom:9,textTransform:"uppercase"}}>Culture and Festivals</div>
          {p.culture.map((a,i)=><div key={i} style={{display:"flex",alignItems:"flex-start",marginBottom:7}}><span style={{color:c,marginRight:8,fontSize:14}}>◆</span><span style={{fontSize:14,color:"#1E293B",lineHeight:1.5}}>{a}</span></div>)}
        </div>
      </div>
    </div>
  );
}

function RestCard({r,onClick}){
  const c=TYPE_COLORS[r.type]||"#6366F1";
  return(
    <div onClick={onClick} style={{background:"#fff",borderRadius:14,overflow:"hidden",boxShadow:"0 2px 10px rgba(0,0,0,0.07)",marginBottom:12,cursor:"pointer",border:"1px solid #F1F5F9"}}>
      <div style={{height:4,background:c}}/>
      <div style={{padding:"13px 15px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5}}>
          <div style={{flex:1,paddingRight:8}}>
            <div style={{fontSize:16,fontWeight:700,color:"#0F172A"}}>{r.name}</div>
            <div style={{fontSize:12,color:"#64748B",marginTop:2}}>{r.city}, {r.state}</div>
          </div>
          <Stars n={r.rating}/>
        </div>
        <span style={{fontSize:11,background:c,color:"#fff",padding:"2px 9px",borderRadius:99,fontWeight:700}}>{r.type}</span>
        <div style={{fontSize:13,color:"#92400E",fontWeight:500,marginTop:7,marginBottom:5}}>{r.dishes.split(",").slice(0,2).join(", ")}</div>
        <div style={{fontSize:12,color:"#64748B",lineHeight:1.5}}>📍 {r.address.substring(0,60)}{r.address.length>60?"...":""}</div>
      </div>
    </div>
  );
}

function RestDetail({r,onClose}){
  const c=TYPE_COLORS[r.type]||"#6366F1";
  return(
    <div style={{position:"fixed",inset:0,zIndex:100,background:"#fff",overflowY:"auto"}}>
      <div style={{background:c,padding:"20px 20px 28px"}}>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:99,color:"#fff",fontSize:14,fontWeight:600,padding:"6px 14px",cursor:"pointer",marginBottom:16}}>Back</button>
        <div style={{fontSize:24,fontWeight:800,color:"#fff"}}>{r.name}</div>
        <div style={{fontSize:14,color:"rgba(255,255,255,0.85)",marginTop:6}}>{r.city}, {r.state}</div>
        <div style={{marginTop:10}}><Stars n={r.rating}/></div>
      </div>
      <div style={{padding:"18px 16px"}}>
        <span style={{fontSize:12,background:c,color:"#fff",padding:"3px 10px",borderRadius:99,fontWeight:700}}>{r.type}</span>
        <div style={{background:"#F8FAFC",borderRadius:12,padding:15,marginTop:15,marginBottom:15}}>
          <div style={{fontSize:11,fontWeight:700,color:"#94A3B8",letterSpacing:1.5,textTransform:"uppercase",marginBottom:7}}>Address</div>
          <div style={{fontSize:14,color:"#1E293B",lineHeight:1.6}}>{r.address}</div>
        </div>
        <div style={{background:"#FFFBEB",borderRadius:12,padding:15,marginBottom:15}}>
          <div style={{fontSize:11,fontWeight:700,color:"#92400E",letterSpacing:1.5,textTransform:"uppercase",marginBottom:7}}>Must Order</div>
          {r.dishes.split(",").map((d,i)=><div key={i} style={{display:"flex",alignItems:"flex-start",marginBottom:7}}><span style={{color:c,marginRight:8,fontSize:14}}>◆</span><span style={{fontSize:14,color:"#92400E",fontWeight:500}}>{d.trim()}</span></div>)}
        </div>
        <div style={{background:c+"15",borderLeft:"3px solid "+c,borderRadius:"0 12px 12px 0",padding:"13px 15px"}}>
          <div style={{fontSize:11,fontWeight:700,color:"#94A3B8",letterSpacing:1.5,textTransform:"uppercase",marginBottom:5}}>Why Go</div>
          <div style={{fontSize:14,color:"#1E293B",lineHeight:1.6,fontStyle:"italic"}}>{r.note}</div>
        </div>
      </div>
    </div>
  );
}

export default function App(){
  const [tab,setTab]=useState("gems");
  const [region,setRegion]=useState("All");
  const [search,setSearch]=useState("");
  const [vegFilter,setVegFilter]=useState("All");
  const [highwayOnly,setHighwayOnly]=useState(false);
  const [selGem,setSelGem]=useState(null);
  const [selPlace,setSelPlace]=useState(null);
  const [selRest,setSelRest]=useState(null);
  const [restType,setRestType]=useState("All");
  const [restState,setRestState]=useState("All");

  const gems=useMemo(()=>GEMS.filter(g=>{
    const mr=region==="All"||g.region===region;
    const mv=vegFilter==="All"||g.veg===vegFilter||g.veg==="Both";
    const mh=!highwayOnly||g.highway;
    const q=search.toLowerCase();
    const ms=!q||g.name.toLowerCase().includes(q)||g.city.toLowerCase().includes(q)||g.state.toLowerCase().includes(q)||g.specialty.toLowerCase().includes(q)||g.mustTry.toLowerCase().includes(q);
    return mr&&mv&&mh&&ms;
  }),[region,search,vegFilter,highwayOnly]);

  const places=useMemo(()=>PLACES.filter(p=>{
    const mr=region==="All"||p.region===region;
    const q=search.toLowerCase();
    const ms=!q||p.city.toLowerCase().includes(q)||p.state.toLowerCase().includes(q)||p.famous.toLowerCase().includes(q)||p.food.some(f=>f.toLowerCase().includes(q));
    return mr&&ms;
  }),[region,search]);

  const allStates=useMemo(()=>["All",...Array.from(new Set(RESTAURANTS.map(r=>r.state))).sort()],[]);
  const allTypes=["All",...Object.keys(TYPE_COLORS)];

  const rests=useMemo(()=>RESTAURANTS.filter(r=>{
    const mt=restType==="All"||r.type===restType;
    const ms=restState==="All"||r.state===restState;
    const q=search.toLowerCase();
    const mq=!q||r.name.toLowerCase().includes(q)||r.city.toLowerCase().includes(q)||r.dishes.toLowerCase().includes(q);
    return mt&&ms&&mq;
  }),[restType,restState,search]);

  const TABS=[{id:"gems",label:"Hidden Gems"},{id:"places",label:"Places"},{id:"restaurants",label:"Eat"}];

  return(
    <div style={{background:"#F8FAFC",minHeight:"100vh",maxWidth:480,margin:"0 auto",fontFamily:"Georgia,serif",paddingBottom:80}}>
      <div style={{background:"linear-gradient(135deg,#1A1A2E,#2D1B69,#0F3460)",padding:"18px 16px 0",position:"sticky",top:0,zIndex:50}}>
        <div style={{textAlign:"center",paddingBottom:8}}>
          <div style={{fontSize:11,letterSpacing:3,color:"#F59E0B",textTransform:"uppercase",marginBottom:2}}>Reference Guide</div>
          <div style={{fontSize:20,fontWeight:800,color:"#fff"}}>India Guide</div>
          <div style={{fontSize:10,color:"rgba(255,255,255,0.5)",marginTop:1}}>Food · Heritage · Culture · Travel</div>
        </div>
        <div style={{position:"relative",marginBottom:8}}>
          <input type="text" placeholder="Search city, food, festival, dish..." value={search} onChange={e=>setSearch(e.target.value)} style={{width:"100%",padding:"8px 15px 8px 34px",borderRadius:99,border:"none",background:"rgba(255,255,255,0.12)",color:"#fff",fontSize:12,outline:"none",boxSizing:"border-box"}}/>
          <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",fontSize:14}}>🔍</span>
          {search&&<button onClick={()=>setSearch("")} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:"rgba(255,255,255,0.6)",cursor:"pointer",fontSize:14}}>X</button>}
        </div>
        <div style={{display:"flex",borderBottom:"1px solid rgba(255,255,255,0.1)"}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,padding:"8px 0",background:"none",border:"none",color:tab===t.id?"#F59E0B":"rgba(255,255,255,0.5)",fontSize:11,fontWeight:tab===t.id?700:500,cursor:"pointer",borderBottom:tab===t.id?"2px solid #F59E0B":"2px solid transparent"}}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab==="gems"&&(
        <div style={{padding:"14px 12px 0"}}>
          <div style={{background:"linear-gradient(135deg,#92400E,#F59E0B)",borderRadius:14,padding:"14px 16px",marginBottom:14}}>
            <div style={{fontSize:13,fontWeight:800,color:"#fff",marginBottom:3}}>Hidden Gems · Dhabas · Local Secrets</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.85)"}}>Small places, highway stops, city lanes and temple town stalls. With Google Maps directions.</div>
          </div>
          <div style={{overflowX:"auto",display:"flex",gap:7,paddingBottom:9,scrollbarWidth:"none"}}>
            {REGIONS.map(r=>{
              const c=COLORS[r]||"#1A1A2E";
              const active=region===r;
              return <button key={r} onClick={()=>setRegion(r)} style={{whiteSpace:"nowrap",padding:"5px 11px",borderRadius:99,border:active?"none":"1.5px solid #E2E8F0",background:active?(r==="All"?"#1A1A2E":c):"#fff",color:active?"#fff":"#64748B",fontSize:10,fontWeight:600,cursor:"pointer",flexShrink:0}}>{r}</button>;
            })}
          </div>
          <div style={{display:"flex",gap:7,marginBottom:10,flexWrap:"wrap"}}>
            {["All","Veg","Non-Veg"].map(v=>(
              <button key={v} onClick={()=>setVegFilter(v)} style={{padding:"4px 12px",borderRadius:99,border:"1.5px solid",borderColor:vegFilter===v?(VEG_COLORS[v]||"#1A1A2E"):"#E2E8F0",background:vegFilter===v?(VEG_COLORS[v]||"#1A1A2E"):"#fff",color:vegFilter===v?"#fff":"#64748B",fontSize:11,fontWeight:600,cursor:"pointer"}}>{v==="Veg"?"🟢 Veg":v==="Non-Veg"?"🔴 Non-Veg":"All"}</button>
            ))}
            <button onClick={()=>setHighwayOnly(!highwayOnly)} style={{padding:"4px 12px",borderRadius:99,border:"1.5px solid",borderColor:highwayOnly?"#F59E0B":"#E2E8F0",background:highwayOnly?"#F59E0B":"#fff",color:highwayOnly?"#fff":"#64748B",fontSize:11,fontWeight:600,cursor:"pointer"}}>🛣 Highway Only</button>
          </div>
          <div style={{fontSize:12,color:"#94A3B8",marginBottom:11}}>{gems.length} places found</div>
          {gems.map((g,i)=><GemCard key={i} g={g} onClick={()=>setSelGem(g)}/>)}
          {gems.length===0&&<div style={{textAlign:"center",padding:"50px 20px",color:"#94A3B8"}}><div style={{fontSize:15,fontWeight:600,color:"#64748B"}}>No results found</div></div>}
        </div>
      )}

      {tab==="places"&&(
        <div style={{padding:"14px 12px 0"}}>
          <div style={{overflowX:"auto",display:"flex",gap:7,paddingBottom:11,scrollbarWidth:"none"}}>
            {REGIONS.map(r=>{
              const c=COLORS[r]||"#1A1A2E";
              const active=region===r;
              return <button key={r} onClick={()=>setRegion(r)} style={{whiteSpace:"nowrap",padding:"5px 11px",borderRadius:99,border:active?"none":"1.5px solid #E2E8F0",background:active?(r==="All"?"#1A1A2E":c):"#fff",color:active?"#fff":"#64748B",fontSize:10,fontWeight:600,cursor:"pointer",flexShrink:0}}>{r}</button>;
            })}
          </div>
          <div style={{fontSize:12,color:"#94A3B8",marginBottom:11}}>{places.length} places found</div>
          {places.map(p=><PlaceCard key={p.state+p.city} p={p} onClick={()=>setSelPlace(p)}/>)}
          {places.length===0&&<div style={{textAlign:"center",padding:"50px 20px",color:"#94A3B8"}}><div style={{fontSize:15,fontWeight:600,color:"#64748B"}}>No results found</div></div>}
        </div>
      )}

      {tab==="restaurants"&&(
        <div style={{padding:"14px 12px 0"}}>
          <div style={{overflowX:"auto",display:"flex",gap:7,paddingBottom:9,scrollbarWidth:"none"}}>
            {allTypes.map(t=>{
              const c=TYPE_COLORS[t]||"#1A1A2E";
              const active=restType===t;
              return <button key={t} onClick={()=>setRestType(t)} style={{whiteSpace:"nowrap",padding:"5px 11px",borderRadius:99,border:active?"none":"1.5px solid #E2E8F0",background:active?c:"#fff",color:active?"#fff":"#64748B",fontSize:10,fontWeight:600,cursor:"pointer",flexShrink:0}}>{t}</button>;
            })}
          </div>
          <select value={restState} onChange={e=>setRestState(e.target.value)} style={{width:"100%",padding:"9px 13px",borderRadius:10,border:"1.5px solid #E2E8F0",background:"#fff",fontSize:13,color:"#374151",outline:"none",marginBottom:11}}>
            {allStates.map(s=><option key={s} value={s}>{s==="All"?"All States":s}</option>)}
          </select>
          <div style={{fontSize:12,color:"#94A3B8",marginBottom:11}}>{rests.length} restaurants found</div>
          {rests.map((r,i)=><RestCard key={i} r={r} onClick={()=>setSelRest(r)}/>)}
          {rests.length===0&&<div style={{textAlign:"center",padding:"50px 20px",color:"#94A3B8"}}><div style={{fontSize:15,fontWeight:600,color:"#64748B"}}>No restaurants found</div></div>}
        </div>
      )}

      {selGem&&<GemDetail g={selGem} onClose={()=>setSelGem(null)}/>}
      {selPlace&&<PlaceDetail p={selPlace} onClose={()=>setSelPlace(null)}/>}
      {selRest&&<RestDetail r={selRest} onClose={()=>setSelRest(null)}/>}
    </div>
  );
}
