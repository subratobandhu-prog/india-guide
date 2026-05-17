import { useState, useMemo } from "react";

const PLACES = [
  { region:"North India", state:"Rajasthan", city:"Jaipur", food:["Dal Baati Churma","Ghewar","Pyaaz Kachori","Laal Maas","Mirchi Bada"], famous:"Pink City · Rajput heritage · gem & jewelry trade", attractions:["Amber Fort","Hawa Mahal","City Palace","Jantar Mantar (UNESCO)","Nahargarh Fort"], culture:["Teej Festival","Gangaur","Block printing","Blue pottery","Kathputli puppetry"], note:"UNESCO World Heritage City." },
  { region:"North India", state:"Rajasthan", city:"Jodhpur", food:["Makhaniya Lassi","Mirchi Vada","Mawa Kachori"], famous:"Blue City · Marwar heritage · Mehrangarh Fort", attractions:["Mehrangarh Fort","Umaid Bhawan Palace","Jaswant Thada"], culture:["Marwar Festival","Bandhani textiles"], note:"Famous for blue-painted old city." },
  { region:"North India", state:"Uttar Pradesh", city:"Agra", food:["Petha (GI tag)","Bedai","Jalebi","Mughlai Biryani"], famous:"Taj Mahal · Mughal Empire capital", attractions:["Taj Mahal (UNESCO)","Agra Fort (UNESCO)","Fatehpur Sikri (UNESCO)"], culture:["Taj Mahotsav","Marble inlay","Zari embroidery"], note:"Taj Mahal is one of Seven Wonders of the World." },
  { region:"North India", state:"Uttar Pradesh", city:"Varanasi", food:["Banarasi Paan","Tamatar Chaat","Kachori Sabzi","Thandai","Rabri"], famous:"Oldest living city · Holiest Hindu city · Ganga Ghats", attractions:["Dashashwamedh Ghat","Kashi Vishwanath Temple","Sarnath","Manikarnika Ghat"], culture:["Ganga Aarti (daily)","Dev Deepawali","Banarasi silk (GI tag)"], note:"Working cremation city and living university of Hindu philosophy." },
  { region:"North India", state:"Uttar Pradesh", city:"Lucknow", food:["Tunday Kebab","Lucknawi Biryani","Sheermal","Nihari","Kulfi"], famous:"City of Nawabs · Awadhi cuisine · Chikankari embroidery", attractions:["Bara Imambara","Chota Imambara","Rumi Darwaza"], culture:["Chikankari embroidery (GI tag)","Nawabi culture","Urdu poetry"], note:"Awadhi dum cooking invented here." },
  { region:"North India", state:"Punjab", city:"Amritsar", food:["Amritsari Kulcha","Amritsari Fish Fry","Makki di Roti","Lassi","Jalebi"], famous:"Golden Temple · Holiest Sikh site · Jallianwala Bagh", attractions:["Golden Temple","Jallianwala Bagh","Wagah Border","Partition Museum"], culture:["Lohri","Baisakhi","Langar tradition","Bhangra","Giddha"], note:"Golden Temple serves langar to 100,000+ people daily." },
  { region:"North India", state:"Delhi", city:"Old Delhi / New Delhi", food:["Chole Bhature","Butter Chicken","Dahi Bhalle","Paranthe Wali Gali","Nihari","Kebabs"], famous:"National capital · Mughal & colonial heritage · Street food capital", attractions:["Red Fort (UNESCO)","Qutub Minar (UNESCO)","Humayun's Tomb (UNESCO)","India Gate","Jama Masjid"], culture:["Republic Day Parade","Qawwali at Nizamuddin","Surajkund Crafts Mela"], note:"Butter Chicken reportedly invented at Moti Mahal, Daryaganj." },
  { region:"North India", state:"Himachal Pradesh", city:"Manali", food:["Sidu","Trout curry","Chha Gosht"], famous:"Adventure sports · Himalayan gateway · Rohtang Pass", attractions:["Rohtang Pass","Solang Valley","Hadimba Temple","Old Manali"], culture:["Kullu Dussehra","Tibetan Buddhist monasteries"], note:"Rohtang now connected via Atal Tunnel." },
  { region:"North India", state:"Himachal Pradesh", city:"Dharamshala", food:["Thukpa","Momos","Tsampa","Butter tea"], famous:"Tibetan Govt-in-Exile · Dalai Lama's residence · Little Lhasa", attractions:["Namgyal Monastery","Tsuglagkhang Temple","Dharamshala Cricket Stadium"], culture:["Tibetan Buddhist culture","Losar"], note:"Dalai Lama has lived here since 1960." },
  { region:"North India", state:"Uttarakhand", city:"Rishikesh", food:["Choila","Singori","Rhododendron juice"], famous:"Yoga capital of world · Adventure sports · Beatles ashram", attractions:["Lakshman Jhula","Ram Jhula","Beatles Ashram","Triveni Ghat"], culture:["International Yoga Festival","White water rafting"], note:"World's highest concentration of yoga ashrams." },
  { region:"South India", state:"Tamil Nadu", city:"Chennai", food:["Filter Coffee","Idli Sambar","Dosa","Chettinad Chicken","Rasam"], famous:"Detroit of India · Dravidian culture · Classical arts · IT hub", attractions:["Marina Beach (world's 2nd longest)","Kapaleeshwarar Temple","Fort St. George"], culture:["Bharatanatyam","Carnatic music","Chennai Music Season","Pongal"], note:"Marina Beach stretches 13 km." },
  { region:"South India", state:"Tamil Nadu", city:"Madurai", food:["Madurai Kari Dosa","Jigarthanda","Parotta Salna"], famous:"Temple city · Meenakshi Amman Temple · 2500+ years old", attractions:["Meenakshi Amman Temple","Thirumalai Nayakkar Palace"], culture:["Chithirai Festival","Jallikattu","Karagattam dance"], note:"Meenakshi Temple has 14 gopurams and 33,000+ sculptures." },
  { region:"South India", state:"Kerala", city:"Kochi", food:["Karimeen Pollichathu","Prawn Moilee","Duck Roast","Beef Fry"], famous:"Queen of Arabian Sea · Historic spice port · Jewish, Portuguese, Dutch heritage", attractions:["Fort Kochi Chinese Fishing Nets","Mattancherry Palace","Paradesi Synagogue"], culture:["Kochi-Muziris Biennale (Asia's largest art festival)","Snake Boat Races"], note:"Asia's oldest synagogue (1568)." },
  { region:"South India", state:"Kerala", city:"Alleppey", food:["Karimeen Pollichathu","Crab Curry"], famous:"Venice of the East · Houseboat capital · Backwaters", attractions:["Vembanad Lake","Nehru Trophy Boat Race venue","Alappuzha Beach"], culture:["Nehru Trophy Snake Boat Race (August)","Houseboat tourism"], note:"Kerala backwaters span 900 km." },
  { region:"South India", state:"Karnataka", city:"Bengaluru", food:["Masala Dosa (MTR origin)","Filter Coffee","Benne Dose","Ragi Mudde"], famous:"Silicon Valley of India · Startup ecosystem · IT capital", attractions:["Lalbagh Botanical Garden","Cubbon Park","Tipu Sultan's Summer Palace"], culture:["Ugadi","Rajyotsava","Yakshagana theatre"], note:"MTR credited with inventing Masala Dosa." },
  { region:"South India", state:"Karnataka", city:"Mysuru", food:["Mysore Pak (GI tag)","Mysore Masala Dosa","Mosaranna"], famous:"City of Palaces · Silk · Sandalwood · Yoga · Dasara", attractions:["Mysore Palace","Chamundeshwari Temple","Brindavan Gardens"], culture:["Dasara (10-day royal procession)","Mysore silk (GI tag)","Ashtanga yoga origin"], note:"Mysore Pak invented in Mysore Palace kitchens ~1935." },
  { region:"South India", state:"Karnataka", city:"Hampi", food:["Bisi Bele Bath","Karnataka thali"], famous:"Vijayanagara Empire ruins · UNESCO World Heritage", attractions:["Virupaksha Temple","Vittala Temple (musical pillars)","Stone Chariot"], culture:["Hampi Utsav","Vijayanagara architectural tradition"], note:"Musical pillars produce different notes when struck." },
  { region:"South India", state:"Telangana", city:"Hyderabad", food:["Hyderabadi Dum Biryani (GI tag)","Haleem (GI tag)","Irani Chai","Osmania Biscuits"], famous:"City of Nizams · Biryani capital · Pearl trading · IT hub", attractions:["Charminar","Golconda Fort","Salar Jung Museum","Ramoji Film City"], culture:["Bonalu festival","Bathukamma","Irani café culture"], note:"Biryani and Haleem both have GI tags." },
  { region:"West India", state:"Maharashtra", city:"Mumbai", food:["Vada Pav","Pav Bhaji","Bhel Puri","Misal Pav","Bombay Duck fry"], famous:"Financial capital · Bollywood · Colonial heritage", attractions:["Gateway of India","Marine Drive","Elephanta Caves (UNESCO)","CST (UNESCO)"], culture:["Ganesh Chaturthi (biggest in India)","Bollywood","Dabbawalas"], note:"Ganesh Chaturthi: 150,000+ idol immersions." },
  { region:"West India", state:"Maharashtra", city:"Pune", food:["Misal Pav","Mastani","Puran Poli","Sabudana Khichdi"], famous:"Oxford of the East · Peshwa Maratha capital · IT hub", attractions:["Shaniwar Wada","Aga Khan Palace","Sinhagad Fort"], culture:["Ganesh Chaturthi","Lavani dance","Tamasha theatre"], note:"Osho's Foundation attracts thousands of international visitors." },
  { region:"West India", state:"Gujarat", city:"Ahmedabad", food:["Dhokla","Khandvi","Fafda Jalebi","Undhiyu","Thepla"], famous:"First UNESCO World Heritage City in India · Gandhi's Sabarmati Ashram", attractions:["Sabarmati Ashram","Adalaj Stepwell","Sidi Saiyyed Mosque"], culture:["Navratri Garba (UNESCO)","Uttarayan Kite Festival"], note:"India's first UNESCO World Heritage City." },
  { region:"West India", state:"Goa", city:"North Goa", food:["Goan Fish Curry","Prawn Balchão","Bebinca","Sorpotel","Vindaloo","Feni"], famous:"Beach tourism · Portuguese heritage · Nightlife", attractions:["Bom Jesus Basilica (UNESCO)","Fort Aguada","Calangute & Baga beaches","Dudhsagar Falls"], culture:["Goa Carnival","Shigmo festival","Mando music"], note:"Portuguese colony until 1961 — last European colony in India." },
  { region:"East India", state:"West Bengal", city:"Kolkata", food:["Rosogolla (GI tag)","Sandesh","Mishti Doi","Kosha Mangsho","Hilsa fish in mustard","Kati Roll","Phuchka"], famous:"Cultural capital · Nobel laureate city · Colonial heritage", attractions:["Victoria Memorial","Howrah Bridge","Kalighat Temple","Indian Museum"], culture:["Durga Puja (UNESCO)","Tagore legacy (Nobel 1913)","Baul folk music"], note:"Durga Puja: 45,000+ pandals, UNESCO-listed." },
  { region:"East India", state:"West Bengal", city:"Darjeeling", food:["Darjeeling First Flush Tea (GI tag)","Momos","Thukpa"], famous:"Queen of Hills · World's finest teas · UNESCO toy train", attractions:["Tiger Hill sunrise","Darjeeling Himalayan Railway (UNESCO)","Happy Valley Tea Estate"], culture:["Gorkha community heritage","Lepcha tribe","Losar"], note:"First Flush is among world's most expensive teas." },
  { region:"East India", state:"Odisha", city:"Puri", food:["Khechudi","Dalma","Chhena Poda","Rasagola","Malpua"], famous:"Jagannath Temple · Rath Yatra (world's largest chariot festival)", attractions:["Jagannath Temple","Puri Beach","Chilika Lake"], culture:["Rath Yatra (UNESCO)","Odissi dance origin"], note:"Rath Yatra gave English the word 'juggernaut'." },
  { region:"East India", state:"Bihar", city:"Bodh Gaya", food:["Simple vegetarian","Tibetan Thukpa"], famous:"Where Buddha attained enlightenment · Holiest Buddhist site", attractions:["Mahabodhi Temple (UNESCO)","Bodhi Tree","Giant Buddha statue"], culture:["Buddha Jayanti","International Buddhist pilgrimage"], note:"Most important Buddhist pilgrimage site in the world." },
  { region:"Northeast India", state:"Assam", city:"Guwahati", food:["Masor Tenga","Duck Curry","Pork with bamboo shoots","Pithas","Khar"], famous:"Gateway to Northeast · Kamakhya Temple · Brahmaputra · Tea & silk", attractions:["Kamakhya Temple","Umananda Island Temple","Kaziranga NP (nearby)"], culture:["Bihu (UNESCO nominee)","Assam Muga silk (GI tag)","Sattriya dance (UNESCO)"], note:"Muga silk produced only in Assam — world's rarest commercial silk." },
  { region:"Northeast India", state:"Meghalaya", city:"Shillong", food:["Jadoh","Doh Khlieh","Tungrymbai","Bamboo shoot dishes"], famous:"Scotland of the East · Rock music capital · Matrilineal society", attractions:["Don Bosco Museum","Ward's Lake","Umiam Lake","Mawphlang Sacred Forest"], culture:["Khasi matrilineal society","Nongkrem dance","Wangala festival"], note:"Highest density of rock bands per capita of any Indian city." },
  { region:"Northeast India", state:"Nagaland", city:"Kohima", food:["Smoked pork with Axone","Bamboo shoot curry","Naga Ghost Pepper dishes"], famous:"Hornbill Festival · Naga warrior heritage · WW2 Battle of Kohima", attractions:["Kohima War Cemetery","Dzukou Valley","Japfü Peak"], culture:["Hornbill Festival (December — all 16 Naga tribes)","Tribal tattoo traditions"], note:"Battle of Kohima (1944) stopped Japanese advance into India." },
  { region:"Northeast India", state:"Sikkim", city:"Gangtok", food:["Momos","Thukpa","Phagshapa","Sel Roti","Chang"], famous:"Himalayan Buddhist kingdom · First fully organic state · Kanchenjunga", attractions:["Rumtek Monastery","Nathu La Pass","Tsomgo Lake","Yumthang Valley"], culture:["Losar","Saga Dawa","Lepcha indigenous tribe"], note:"First Indian state to declare 100% organic farming." },
  { region:"Central India", state:"Madhya Pradesh", city:"Khajuraho", food:["Dal Bafla"], famous:"Chandela dynasty temples with erotic sculptures · UNESCO World Heritage", attractions:["Khajuraho Temples — Western Group (UNESCO)","Eastern Group (Jain)"], culture:["Khajuraho Dance Festival (February)"], note:"Erotic sculptures are only ~10% of carvings." },
  { region:"Central India", state:"Madhya Pradesh", city:"Gwalior", food:["Bedai","Gajak (GI tag)","Moong Dal Kachori"], famous:"Gwalior Fort · Scindia dynasty · Oldest Hindustani music gharana", attractions:["Gwalior Fort","Jai Vilas Palace","Tansen's Tomb"], culture:["Gwalior Gharana (oldest Hindustani music)","Tansen Sangeet Samaroh"], note:"Tansen, Akbar's court musician, is buried here." },
  { region:"Union Territories", state:"Jammu & Kashmir", city:"Srinagar", food:["Rogan Josh (GI tag)","Yakhni","Gushtaba","Kahwa","Sheer Chai","Haak"], famous:"Dal Lake · Paradise on Earth · Wazwan feast · Pashmina shawls", attractions:["Dal Lake & Shikara rides","Shalimar Bagh","Nishat Bagh","Gulmarg (skiing)"], culture:["Wazwan (36-dish feast)","Pashmina shawl (GI tag)","Sufi music"], note:"Kashmiri Pashmina from Changthangi goat fiber at 4,000m altitude." },
  { region:"Union Territories", state:"Ladakh", city:"Leh", food:["Thukpa","Skyu","Tsampa","Butter tea","Chang"], famous:"Cold desert · Buddhist capital · Pangong Lake · Khardung La", attractions:["Pangong Tso","Thiksey Monastery","Hemis Monastery","Khardung La Pass"], culture:["Hemis Festival","Losar","Ladakhi archery"], note:"Hemis Festival displays world's largest Thangka painting once every 12 years." },
  { region:"Union Territories", state:"Puducherry", city:"Puducherry", food:["French crepes","Pondicherry fish curry","Avial","Filter coffee"], famous:"French colonial heritage · Sri Aurobindo Ashram · Auroville", attractions:["Sri Aurobindo Ashram","Auroville","White Town French Quarter","Promenade Beach"], culture:["Auroville (50+ nationalities)","Integral Yoga","French-Tamil cultural fusion"], note:"Auroville governed by UNESCO charter." },
];

const RESTAURANTS = [
  { state:"Delhi", city:"Old Delhi", name:"Karim's", address:"Near Jama Masjid, 16 Gali Kababian, Old Delhi 110006", dishes:"Seekh Kebab, Mutton Korma, Biryani", type:"Iconic / Legacy", note:"Est. 1913 — most legendary Mughlai restaurant in India.", rating:5 },
  { state:"Delhi", city:"New Delhi", name:"Bukhara — ITC Maurya", address:"ITC Maurya Hotel, Sardar Patel Marg, New Delhi 110021", dishes:"Dal Bukhara, Kebabs, Sikandari Raan", type:"Fine Dining", note:"Ranked one of Asia's finest restaurants for 35+ years.", rating:5 },
  { state:"Delhi", city:"New Delhi", name:"Sita Ram Diwan Chand", address:"243 Chitli Qabar, Paharganj, New Delhi 110055", dishes:"Chole Bhature (legendary)", type:"Street / Dhaba", note:"Best Chole Bhature in Delhi by consensus. Opens 8am. Cash only.", rating:5 },
  { state:"Uttar Pradesh", city:"Varanasi", name:"Kashi Chat Bhandar", address:"Thatheri Bazar, near Vishwanath Gali, Varanasi 221001", dishes:"Tamatar Chaat, Dahi Bhalla", type:"Street / Dhaba", note:"Most iconic chaat shop in Varanasi. Decades-old.", rating:5 },
  { state:"Uttar Pradesh", city:"Varanasi", name:"Blue Lassi Shop", address:"Near Vishwanath Gali, Varanasi 221001", dishes:"Lassi — fruit, dry fruit, chocolate varieties (clay pots)", type:"Heritage Eatery", note:"100+ year old clay pot lassi shop. Most photographed food spot in Varanasi.", rating:5 },
  { state:"Uttar Pradesh", city:"Lucknow", name:"Tunday Kababi (Original)", address:"Aminabad, Lucknow 226018", dishes:"Galouti Kebab — original recipe with 160+ spices", type:"Heritage Eatery", note:"Est. 1905 — over 100 years old.", rating:5 },
  { state:"Punjab", city:"Amritsar", name:"Kesar Da Dhaba", address:"Near Telephone Exchange, Shastri Market, Amritsar 143001", dishes:"Makki di Roti, Sarson da Saag, Dal Makhani", type:"Heritage Eatery", note:"Est. 1916. Over 100 years old. Ghee-rich authentic Punjabi food.", rating:5 },
  { state:"Punjab", city:"Amritsar", name:"Kulcha Land", address:"Ranjit Avenue, Amritsar 143001", dishes:"Amritsari Kulcha — butter stuffed, many varieties", type:"Heritage Eatery", note:"Most celebrated kulcha spot in Amritsar.", rating:5 },
  { state:"Rajasthan", city:"Jaipur", name:"Laxmi Mishtan Bhandar (LMB)", address:"Johari Bazaar, Jaipur 302003", dishes:"Rajasthani thali, Ghewar, Pyaaz Kachori", type:"Heritage Eatery", note:"Est. 1954. Most iconic sweets and thali restaurant in Jaipur.", rating:5 },
  { state:"Rajasthan", city:"Jaipur", name:"Rawat Mishthan Bhandar", address:"Station Road, near Railway Station, Jaipur 302006", dishes:"Pyaaz Kachori, Dal Kachori, sweets", type:"Street / Dhaba", note:"Best kachori in Jaipur. Opens early, finishes early.", rating:5 },
  { state:"Maharashtra", city:"Mumbai", name:"Britannia & Co.", address:"Wakefield House, 11 Sprott Road, Ballard Estate, Fort, Mumbai 400001", dishes:"Berry Pulao, Dhansak, Mutton Salli", type:"Heritage Eatery", note:"Est. 1923 — Parsi institution. Closed Sundays. Lunch only.", rating:5 },
  { state:"Maharashtra", city:"Mumbai", name:"Bademiya", address:"Tulloch Road, Apollo Bunder, Colaba, Mumbai 400001", dishes:"Seekh Kebab, Chicken Tikka, Baida Roti", type:"Street / Dhaba", note:"Mumbai street food institution since 1946. Open late night.", rating:4 },
  { state:"Maharashtra", city:"Mumbai", name:"Leopold Café", address:"S.B. Singh Road, Colaba Causeway, Colaba, Mumbai 400001", dishes:"Continental, Indian, beer", type:"Heritage Eatery", note:"Est. 1871. Survived 2008 Mumbai attacks — bullet marks still visible.", rating:4 },
  { state:"Gujarat", city:"Ahmedabad", name:"Agashiye — House of MG", address:"House of MG, Opposite Sidi Saiyyed Mosque, Ahmedabad 380001", dishes:"Gujarati thali — changes daily, pure vegetarian", type:"Fine Dining", note:"India's best rotating Gujarati thali. Book ahead.", rating:5 },
  { state:"West Bengal", city:"Kolkata", name:"Peter Cat", address:"18 Park Street, Kolkata 700016", dishes:"Chelo Kebab, sizzlers, Continental", type:"Heritage Eatery", note:"Est. 1975. Legendary Chelo Kebab. Book ahead for weekends.", rating:5 },
  { state:"West Bengal", city:"Kolkata", name:"Mocambo", address:"25B Park Street, Kolkata 700016", dishes:"Devilled Crab, Chicken a la Kiev, sizzlers", type:"Heritage Eatery", note:"Est. 1956. Park Street institution. Famous Devilled Crab.", rating:5 },
  { state:"West Bengal", city:"Kolkata", name:"Flury's", address:"18 Park Street, Kolkata 700016", dishes:"Pastries, tea, breakfast, rum balls, plum cake", type:"Cafe / Bakery", note:"Est. 1927 by Swiss couple. Kolkata's most famous bakery.", rating:5 },
  { state:"West Bengal", city:"Darjeeling", name:"Glenary's", address:"Nehru Road, Darjeeling 734101", dishes:"Darjeeling tea, English breakfast, pastries", type:"Cafe / Bakery", note:"Est. 1935. Most iconic café in Darjeeling. Live music evenings.", rating:5 },
  { state:"Tamil Nadu", city:"Chennai", name:"Saravana Bhavan", address:"293 Rangarajapuram Main Road, Kodambakkam, Chennai 600024", dishes:"Dosa, Idli Sambar, Pongal", type:"Heritage Eatery", note:"Est. 1981. Now in 20+ countries. Original branch is still the best.", rating:5 },
  { state:"Karnataka", city:"Bengaluru", name:"MTR — Mavalli Tiffin Rooms", address:"14 Lalbagh Road, Mavalli, Basavanagudi, Bengaluru 560004", dishes:"Masala Dosa (inventor), Rava Idly (inventor), filter coffee", type:"Heritage Eatery", note:"Est. 1924. MTR invented Masala Dosa. Arrive before 7:30am.", rating:5 },
  { state:"Karnataka", city:"Bengaluru", name:"Vidyarthi Bhavan", address:"32 Gandhi Bazar Main Road, Basavanagudi, Bengaluru 560004", dishes:"Masala Dosa, Vada — old-school South Indian", type:"Heritage Eatery", note:"Est. 1943. Perpetual queues on weekends. No reservations.", rating:5 },
  { state:"Telangana", city:"Hyderabad", name:"Café Bahar — Hyderguda", address:"4-1-1174/1, King Koti Road, Hyderguda, Hyderabad 500029", dishes:"Hyderabadi Dum Biryani, Irani Chai, Kebabs", type:"Street / Dhaba", note:"Hyderabad's most legendary biryani. Locals drive from Bangalore for this.", rating:5 },
  { state:"Telangana", city:"Hyderabad", name:"Hotel Shadab — Old City", address:"Ghansi Bazar, Near Charminar, Hyderabad 500002", dishes:"Hyderabadi Biryani, Haleem, Paya", type:"Heritage Eatery", note:"Near Charminar. Authentic Old City experience.", rating:5 },
  { state:"Telangana", city:"Hyderabad", name:"Nimrah Café — Charminar", address:"Near Charminar, Old City, Hyderabad 500002", dishes:"Irani Chai + Osmania Biscuits", type:"Street / Dhaba", note:"Most iconic Irani chai experience in Hyderabad.", rating:5 },
  { state:"Kerala", city:"Kochi", name:"The Rice Boat — Taj Malabar", address:"Willingdon Island, Kochi 682009", dishes:"Kerala seafood — Karimeen Pollichathu, Prawn Moilee", type:"Fine Dining", note:"Boat-shaped design overlooking harbor. Best fine dining seafood in Kerala.", rating:5 },
  { state:"Kerala", city:"Kochi", name:"Kashi Art Café", address:"Burgher Street, Fort Kochi 682001", dishes:"Western breakfast, banana pancakes, fresh juices", type:"Cafe / Bakery", note:"Most loved café in Fort Kochi. Art gallery + café.", rating:5 },
  { state:"Jammu & Kashmir", city:"Srinagar", name:"Ahdoos Restaurant", address:"Residency Road, Lal Chowk, Srinagar 190001", dishes:"Wazwan — Rogan Josh, Gushtaba, Yakhni", type:"Heritage Eatery", note:"Most famous restaurant for authentic Wazwan in Srinagar. Est. 1918.", rating:5 },
];

const REGIONS = ["All","North India","South India","West India","East India","Northeast India","Central India","Union Territories"];
const COLORS = { "North India":"#C2410C","South India":"#0891B2","West India":"#7C3AED","East India":"#047857","Northeast India":"#B45309","Central India":"#BE185D","Union Territories":"#374151" };
const TYPE_COLORS = { "Street / Dhaba":"#F59E0B","Fine Dining":"#8B5CF6","Heritage Eatery":"#EF4444","Iconic / Legacy":"#EC4899","Cafe / Bakery":"#10B981" };

function Stars({ n }) {
  return <span style={{color:"#F59E0B",fontSize:13}}>{"★".repeat(n)}{"☆".repeat(5-n)}</span>;
}

function PlaceCard({ p, onClick }) {
  const c = COLORS[p.region] || "#374151";
  return (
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

function PlaceDetail({ p, onClose }) {
  const c = COLORS[p.region] || "#374151";
  return (
    <div style={{position:"fixed",inset:0,zIndex:100,background:"#fff",overflowY:"auto"}}>
      <div style={{background:c,padding:"20px 20px 28px"}}>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:99,color:"#fff",fontSize:14,fontWeight:600,padding:"6px 14px",cursor:"pointer",marginBottom:16}}>← Back</button>
        <div style={{fontSize:26,fontWeight:800,color:"#fff",lineHeight:1.2}}>{p.city}</div>
        <div style={{fontSize:14,color:"rgba(255,255,255,0.8)",marginTop:4}}>{p.state} · {p.region}</div>
      </div>
      <div style={{padding:"18px 16px"}}>
        <div style={{background:"#F8FAFC",borderRadius:12,padding:"13px 15px",marginBottom:15}}>
          <div style={{fontSize:11,fontWeight:700,color:"#94A3B8",letterSpacing:1.5,textTransform:"uppercase",marginBottom:5}}>Famous For</div>
          <div style={{fontSize:14,color:"#1E293B",lineHeight:1.6}}>{p.famous}</div>
        </div>
        {p.note&&<div style={{background:c+"15",borderLeft:`3px solid ${c}`,borderRadius:"0 8px 8px 0",padding:"11px 13px",marginBottom:15}}><div style={{fontSize:13,color:"#1E293B",lineHeight:1.6,fontStyle:"italic"}}>{p.note}</div></div>}
        {p.food.length>0&&<Section title="🍽️ Food & Specialties" color={c}><div style={{display:"flex",flexWrap:"wrap",gap:5}}>{p.food.map(f=><span key={f} style={{fontSize:12,background:"#FEF3C7",color:"#92400E",padding:"3px 10px",borderRadius:99,fontWeight:600}}>{f}</span>)}</div></Section>}
        <Section title="📍 Must-See Attractions" color={c}>{p.attractions.map((a,i)=><Row key={i} color={c} text={a}/>)}</Section>
        <Section title="🎭 Culture / Festivals / Craft" color={c}>{p.culture.map((a,i)=><Row key={i} color={c} text={a}/>)}</Section>
      </div>
    </div>
  );
}

function Section({ title, color, children }) {
  return <div style={{marginBottom:18}}><div style={{fontSize:12,fontWeight:700,color,letterSpacing:0.5,marginBottom:9,textTransform:"uppercase"}}>{title}</div>{children}</div>;
}

function Row({ color, text }) {
  return <div style={{display:"flex",alignItems:"flex-start",marginBottom:7}}><span style={{color,marginRight:8,fontSize:14,lineHeight:1.5}}>◆</span><span style={{fontSize:14,color:"#1E293B",lineHeight:1.5}}>{text}</span></div>;
}

function RestCard({ r, onClick }) {
  const c = TYPE_COLORS[r.type] || "#6366F1";
  return (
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
        <div style={{fontSize:13,color:"#92400E",fontWeight:500,marginTop:7,marginBottom:5}}>{r.dishes.split(",").slice(0,2).join(", ")}{r.dishes.split(",").length>2?" ...":""}</div>
        <div style={{fontSize:12,color:"#64748B",lineHeight:1.5}}>📍 {r.address.substring(0,60)}{r.address.length>60?"...":""}</div>
      </div>
    </div>
  );
}

function RestDetail({ r, onClose }) {
  const c = TYPE_COLORS[r.type] || "#6366F1";
  return (
    <div style={{position:"fixed",inset:0,zIndex:100,background:"#fff",overflowY:"auto"}}>
      <div style={{background:c,padding:"20px 20px 28px"}}>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:99,color:"#fff",fontSize:14,fontWeight:600,padding:"6px 14px",cursor:"pointer",marginBottom:16}}>← Back</button>
        <div style={{fontSize:24,fontWeight:800,color:"#fff"}}>{r.name}</div>
        <div style={{fontSize:14,color:"rgba(255,255,255,0.85)",marginTop:6}}>{r.city}, {r.state}</div>
        <div style={{marginTop:10}}><Stars n={r.rating}/></div>
      </div>
      <div style={{padding:"18px 16px"}}>
        <span style={{fontSize:12,background:c,color:"#fff",padding:"3px 10px",borderRadius:99,fontWeight:700}}>{r.type}</span>
        <div style={{background:"#F8FAFC",borderRadius:12,padding:15,marginTop:15,marginBottom:15}}>
          <div style={{fontSize:11,fontWeight:700,color:"#94A3B8",letterSpacing:1.5,textTransform:"uppercase",marginBottom:7}}>📍 Address</div>
          <div style={{fontSize:14,color:"#1E293B",lineHeight:1.6}}>{r.address}</div>
        </div>
        <div style={{background:"#FFFBEB",borderRadius:12,padding:15,marginBottom:15}}>
          <div style={{fontSize:11,fontWeight:700,color:"#92400E",letterSpacing:1.5,textTransform:"uppercase",marginBottom:7}}>🍽️ Must Order</div>
          {r.dishes.split(",").map((d,i)=><Row key={i} color={c} text={d.trim()}/>)}
        </div>
        <div style={{background:c+"15",borderLeft:`3px solid ${c}`,borderRadius:"0 12px 12px 0",padding:"13px 15px"}}>
          <div style={{fontSize:11,fontWeight:700,color:"#94A3B8",letterSpacing:1.5,textTransform:"uppercase",marginBottom:5}}>Why Go</div>
          <div style={{fontSize:14,color:"#1E293B",lineHeight:1.6,fontStyle:"italic"}}>{r.note}</div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("places");
  const [region, setRegion] = useState("All");
  const [search, setSearch] = useState("");
  const [selPlace, setSelPlace] = useState(null);
  const [selRest, setSelRest] = useState(null);
  const [restType, setRestType] = useState("All");
  const [restState, setRestState] = useState("All");

  const places = useMemo(()=>PLACES.filter(p=>{
    const mr = region==="All"||p.region===region;
    const q = search.toLowerCase();
    const ms = !q||p.city.toLowerCase().includes(q)||p.state.toLowerCase().includes(q)||p.famous.toLowerCase().includes(q)||p.food.some(f=>f.toLowerCase().includes(q))||p.culture.some(c=>c.toLowerCase().includes(q));
    return mr&&ms;
  }),[region,search]);

  const allStates = useMemo(()=>["All",...Array.from(new Set(RESTAURANTS.map(r=>r.state))).sort()],[]);
  const allTypes = ["All",...Object.keys(TYPE_COLORS)];

  const rests = useMemo(()=>RESTAURANTS.filter(r=>{
    const mt = restType==="All"||r.type===restType;
    const ms = restState==="All"||r.state===restState;
    const q = search.toLowerCase();
    const mq = !q||r.name.toLowerCase().includes(q)||r.city.toLowerCase().includes(q)||r.dishes.toLowerCase().includes(q);
    return mt&&ms&&mq;
  }),[restType,restState,search]);

  return (
    <div style={{background:"#F8FAFC",minHeight:"100vh",maxWidth:480,margin:"0 auto",fontFamily:"Georgia,serif",paddingBottom:80}}>
      <div style={{background:"linear-gradient(135deg,#1A1A2E,#2D1B69,#0F3460)",padding:"18px 16px 0",position:"sticky",top:0,zIndex:50}}>
        <div style={{textAlign:"center",paddingBottom:10}}>
          <div style={{fontSize:11,letterSpacing:3,color:"#F59E0B",textTransform:"uppercase",marginBottom:3}}>Reference Guide</div>
          <div style={{fontSize:22,fontWeight:800,color:"#fff"}}>🇮🇳 India</div>
          <div style={{fontSize:11,color:"rgba(255,255,255,0.5)",marginTop:1}}>Food · Heritage · Culture · Travel</div>
        </div>
        <div style={{position:"relative",marginBottom:10}}>
          <input type="text" placeholder="Search city, food, festival..." value={search} onChange={e=>setSearch(e.target.value)} style={{width:"100%",padding:"9px 15px 9px 36px",borderRadius:99,border:"none",background:"rgba(255,255,255,0.12)",color:"#fff",fontSize:13,outline:"none",boxSizing:"border-box"}}/>
          <span style={{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)",fontSize:15}}>🔍</span>
          {search&&<button onClick={()=>setSearch("")} style={{position:"absolute",right:11,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:"rgba(255,255,255,0.6)",cursor:"pointer",fontSize:15}}>✕</button>}
        </div>
        <div style={{display:"flex",borderBottom:"1px solid rgba(255,255,255,0.1)"}}>
          {[{id:"places",label:"🗺️ Places"},{id:"restaurants",label:"🍽️ Eat"}].map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,padding:"9px 0",background:"none",border:"none",color:tab===t.id?"#F59E0B":"rgba(255,255,255,0.5)",fontSize:13,fontWeight:tab===t.id?700:500,cursor:"pointer",borderBottom:tab===t.id?"2px solid #F59E0B":"2px solid transparent"}}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab==="places"&&(
        <div style={{padding:"14px 12px 0"}}>
          <div style={{overflowX:"auto",display:"flex",gap:7,paddingBottom:11,scrollbarWidth:"none"}}>
            {REGIONS.map(r=>{
              const c = COLORS[r]||"#1A1A2E";
              const active = region===r;
              return <button key={r} onClick={()=>setRegion(r)} style={{whiteSpace:"nowrap",padding:"5px 13px",borderRadius:99,border:active?"none":"1.5px solid #E2E8F0",background:active?(r==="All"?"#1A1A2E":c):"#fff",color:active?"#fff":"#64748B",fontSize:11,fontWeight:600,cursor:"pointer",flexShrink:0}}>{r}</button>;
            })}
          </div>
          <div style={{fontSize:12,color:"#94A3B8",marginBottom:11}}>{places.length} place{places.length!==1?"s":""} found</div>
          {places.map(p=><PlaceCard key={p.state+p.city} place={p} onClick={()=>setSelPlace(p)}/>)}
          {places.length===0&&<div style={{textAlign:"center",padding:"50px 20px",color:"#94A3B8"}}><div style={{fontSize:36,marginBottom:10}}>🔍</div><div style={{fontSize:15,fontWeight:600,color:"#64748B"}}>No results found</div></div>}
        </div>
      )}

      {tab==="restaurants"&&(
        <div style={{padding:"14px 12px 0"}}>
          <div style={{overflowX:"auto",display:"flex",gap:7,paddingBottom:9,scrollbarWidth:"none"}}>
            {allTypes.map(t=>{
              const c = TYPE_COLORS[t]||"#1A1A2E";
              const active = restType===t;
              return <button key={t} onClick={()=>setRestType(t)} style={{whiteSpace:"nowrap",padding:"5px 13px",borderRadius:99,border:active?"none":"1.5px solid #E2E8F0",background:active?c:"#fff",color:active?"#fff":"#64748B",fontSize:11,fontWeight:600,cursor:"pointer",flexShrink:0}}>{t}</button>;
            })}
          </div>
          <select value={restState} onChange={e=>setRestState(e.target.value)} style={{width:"100%",padding:"9px 13px",borderRadius:10,border:"1.5px solid #E2E8F0",background:"#fff",fontSize:13,color:"#374151",outline:"none",marginBottom:11}}>
            {allStates.map(s=><option key={s} value={s}>{s==="All"?"All States / UTs":s}</option>)}
          </select>
          <div style={{fontSize:12,color:"#94A3B8",marginBottom:11}}>{rests.length} restaurant{rests.length!==1?"s":""} found</div>
          {rests.map((r,i)=><RestCard key={i} r={r} onClick={()=>setSelRest(r)}/>)}
          {rests.length===0&&<div style={{textAlign:"center",padding:"50px 20px",color:"#94A3B8"}}><div style={{fontSize:36,marginBottom:10}}>🍽️</div><div style={{fontSize:15,fontWeight:600,color:"#64748B"}}>No restaurants found</div></div>}
        </div>
      )}

      {selPlace&&<PlaceDetail p={selPlace} onClose={()=>setSelPlace(null)}/>}
      {selRest&&<RestDetail r={selRest} onClose={()=>setSelRest(null)}/>}
    </div>
  );
}
