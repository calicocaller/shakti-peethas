// Adapted from Atul S. (2026), Tantra Vidya's 51-peetha dataset, CC BY 4.0.
// Coordinates are approximate places, not surveyed temple entrances; null means unknown.
const raw = `Kalipeeth (Kalighat)|Kolkata, West Bengal|India|22.520,88.342|Toes of the right foot|Kalika|Nakuleshwar
Kiriteshwari|Kiritkona, West Bengal|India|24.18,88.18|Crown|Vimala|Sanvarta
Bahula|Ketugram, West Bengal|India|23.65,88.08|Left arm|Bahula|Bhiruk
Ujaani|Guskara, West Bengal|India|23.49,87.74|Right wrist|Mangal Chandika|Kapilambar
Yugadya|Kshirgram, West Bengal|India|23.60,87.91|Right great toe|Jugadya|Unknown
Attahas|Labhpur, West Bengal|India|23.82,87.82|Lips|Phullara|Vishvesh
Bakreshwar|Bakreshwar, West Bengal|India|23.88,87.37|Space between the eyebrows|Mahishamardini|Vakranath
Nandipur|Sainthia, West Bengal|India|23.95,87.68|Necklace|Nandini|Nandikeshwar
Nalhati|Nalhati, West Bengal|India|24.30,87.83|Throat|Kalika|Yogesh
Kanchi|Kopai river near Bolpur, West Bengal|India|23.67,87.72|Bones|Devagarbha|Ruru
Vibhash|Tamluk, West Bengal|India|22.30,87.92|Left ankle|Kapalini|Sarvananda
Tristrota|Salbari, West Bengal|India|26.80,88.90|Left leg|Bhramari|Unknown
Ratnavali|Hooghly district, West Bengal|India|22.90,88.35|Right shoulder|Kumari|Unknown
Kamakhya|Nilachal Hill, Guwahati, Assam|India|26.166,91.706|Yoni|Kamakhya|Umananda
Jayanti|Nartiang, Meghalaya|India|25.64,92.12|Left thigh|Jayanti|Kramadishwar
Tripura Sundari|Matabari, Tripura|India|23.51,91.49|Right foot|Tripura Sundari|Tripuresh
Magadha|Patna, Bihar|India|25.61,85.14|Right thigh|Sarvanandakari|Vyomkesh
Vaidyanath|Deoghar, Jharkhand|India|24.49,86.70|Heart|Jaya Durga|Vaidyanath
Utkal (Viraja)|Jajpur, Odisha|India|20.85,86.33|Navel|Vimala|Jagannath
Prayag|Prayagraj, Uttar Pradesh|India|25.44,81.85|Fingers|Lalita|Bhava
Varanasi|Varanasi, Uttar Pradesh|India|25.31,83.01|Earring|Vishalakshi|Kalabhairava
Vrindavan|Vrindavan, Uttar Pradesh|India|27.58,77.69|Ringlets of hair|Uma|Bhuteshwar
Ramgiri|Chitrakoot, Uttar Pradesh (one proposed location)|India|25.20,80.87|Right breast|Shivani|Chanda
Ujjaini|Ujjain, Madhya Pradesh|India|23.18,75.77|Upper lip|Avanti|Lambakarna
Shondesh|Amarkantak, Madhya Pradesh|India|22.67,81.76|Right buttock|Narmada|Bhadrasena
Kalmadhav|Near Amarkantak, Madhya Pradesh|India|22.68,81.75|Left buttock|Kali|Asitanga
Manibandh|Pushkar, Rajasthan|India|26.49,74.55|Two wrists|Gayatri|Sarvananda
Virat|Bairat, Rajasthan (one proposed location)|India|27.43,76.20|Toes of the left foot|Ambika|Amrita
Kurukshetra|Kurukshetra, Haryana|India|29.97,76.83|Ankle bone|Savitri|Sthanu
Jalandhar|Jalandhar, Punjab|India|31.34,75.58|Left breast|Tripuramalini|Bhishana
Jwalamukhi|Kangra, Himachal Pradesh|India|31.87,76.32|Tongue|Siddhida|Unmatta
Mahamaya|Amarnath, Kashmir|India|34.21,75.50|Throat|Mahamaya|Trisandhyeshwar
Prabhas|Veraval, Gujarat|India|20.89,70.40|Stomach|Chandrabhaga|Vakratunda
Janasthan|Nashik, Maharashtra|India|20.00,73.79|Chin|Bhramari|Vikritaksha
Shri Parvat|Srisailam, Andhra Pradesh|India|16.07,78.87|Right anklet|Shrisundari|Sundarananda
Shuchi|Suchindram, Tamil Nadu|India|8.15,77.47|Upper teeth|Narayani|Sanhar
Kanyashram|Kanyakumari, Tamil Nadu|India|8.09,77.54|Back|Sarvani|Nimish
Hinglaj|Hingol valley, Balochistan|Pakistan|25.51,65.51|Crown of the head|Kottari|Bhimalochana
Shivaharkaray|Karachi, Sindh (one proposed location)|Pakistan|24.86,67.01|Third eye|Mahishmardini|Krodhish
Sugandha|Shikarpur, Barisal|Bangladesh|22.78,90.33|Nose|Sunanda|Trayambaka
Chattal|Sitakunda, Chattogram|Bangladesh|22.62,91.67|Right arm|Bhavani|Chandrashekhar
Yashoreshwari|Ishwaripur, Satkhira|Bangladesh|22.32,89.11|Palms and soles|Jashoreshwari|Chanda
Bhavanipur|Sherpur, Bogura|Bangladesh|24.65,89.45|Left anklet|Aparna|Vaman
Shri Shail|Jainpur, South Surma, near Sylhet|Bangladesh|24.87,91.89|Neck|Mahalakshmi|Unknown
Guhyeshwari|Kathmandu|Nepal|27.71,85.35|Both knees|Mahashira|Kapali
Gandaki|Muktinath|Nepal|28.82,83.87|Right cheek|Gandaki Chandi|Chakrapani
Mithila|Janakpur region (one proposed location)|Nepal / India|26.73,85.92|Left shoulder|Uma|Unknown
Manasa|Lake Manasarovar, Tibet|China|30.70,81.47|Right palm|Dakshayani|Amara
Indrakshi|Nainativu|Sri Lanka|9.61,79.78|Anklets|Indrakshi|Unknown
Karnat|Location unidentified|Unknown||Both ears|Jaya Durga|Unknown
Panchsagar|Location unidentified|Unknown||Lower teeth|Varahi|Unknown`;
export type Site={id:number,name:string,place:string,country:string,lat:number|null,lon:number|null,part:string,goddess:string,bhairava:string};
export const sites:Site[]=raw.split('\n').map((line,id)=>{const [name,place,country,coord,part,goddess,bhairava]=line.split('|');const [lat,lon]=coord?coord.split(',').map(Number):[null,null];return {id,name,place,country,lat,lon,part,goddess,bhairava}});
