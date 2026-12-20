export const KNOWLEDGE_CATEGORIES = [
  { id: "rice", en: "Rice Cultivation", ta: "நெல் சாகுபடி" },
  { id: "banana", en: "Banana Cultivation", ta: "வாழை சாகுபடி" },
  { id: "tomato", en: "Tomato Cultivation", ta: "தக்காளி சாகுபடி" },
  { id: "coconut", en: "Coconut Farming", ta: "தென்னை சாகுபடி" },
  { id: "sugarcane", en: "Sugarcane Cultivation", ta: "கரும்பு சாகுபடி" },
  { id: "vegetables", en: "Vegetable Farming", ta: "காய்கறி சாகுபடி" },
  { id: "soil", en: "Soil Management", ta: "மண் மேலாண்மை" },
  { id: "organic", en: "Organic Farming", ta: "இயற்கை விவசாயம்" },
  { id: "irrigation", en: "Irrigation Techniques", ta: "நீர்ப்பாசன நுட்பங்கள்" },
  { id: "fertilizer", en: "Fertilizer Management", ta: "உர மேலாண்மை" },
  { id: "pest", en: "Pest Management", ta: "பூச்சி மேலாண்மை" },
  { id: "disease", en: "Crop Disease Prevention", ta: "பயிர் நோய் தடுப்பு" },
];

export const KNOWLEDGE_ARTICLES = [
  {
    id: "rice-sri-cultivation",
    categoryId: "rice",
    readTime: { en: "5 min", ta: "5 நிமிடம்" },
    image: "/images/hub/rice.jpg",
    title: {
      en: "High-Yield Rice Cultivation & SRI Best Practices",
      ta: "அதிக மகசூல் நெல் சாகுபடி மற்றும் ஒற்றை நாற்று நடவு முறை",
    },
    summary: {
      en: "Step-by-step nursery preparation, young seedling transplanting (14 days), alternate wetting and drying (AWD), and split nitrogen scheduling for stronger tillers.",
      ta: "14 நாள் இளம் நாற்று நடவு, காய்ச்சலும் பாய்ச்சலுமான நீர்ப்பாசனம் மற்றும் பிரித்து தழைச்சத்து இடும் முறைகள்.",
    },
    steps: {
      en: [
        "Select high-yielding, blast-tolerant paddy varieties suited to your local season (Kuruvai, Samba, or Kharif).",
        "Prepare raised nursery beds and treat seeds with Pseudomonas fluorescens before soaking and sprouting.",
        "Transplant 14–16 day old single seedlings at 25 × 25 cm spacing (SRI) or 20 × 15 cm in conventional transplanting.",
        "Practice Alternate Wetting and Drying (AWD) during vegetative phase; maintain shallow 2–3 cm water during panicle initiation and flowering.",
        "Apply nitrogen (Urea) in 3–4 split doses guided by a Leaf Color Chart (LCC) rather than all at once.",
      ],
      ta: [
        "உங்கள் பகுதி பருவத்திற்கு (குறுவை, சம்பா, நவரை) ஏற்ற குலைநோய் தாங்கும் அதிக மகசூல் நெல் ரகங்களைத் தேர்ந்தெடுக்கவும்.",
        "மேட்டுப்பாத்தி நாற்றங்கால் அமைத்து, விதைப்பதற்கு முன் சூடோமோனாஸ் கொண்டு விதை நேர்த்தி செய்யவும்.",
        "14–16 நாள் இளம் நாற்றுகளை ஒற்றை நாற்று முறையில் 25 × 25 செ.மீ இடைவெளியில் நடவு செய்யவும்.",
        "வளர்ச்சிப் பருவத்தில் காய்ச்சலும் பாய்ச்சலுமாக நீர் பாய்ச்சவும்; கதிர் உருவாகும் மற்றும் பூக்கும் பருவத்தில் 2–3 செ.மீ நீர் நிறுத்தவும்.",
        "இலை வண்ண அட்டை (LCC) வழிகாட்டல்படி தழைச்சத்தை (யூரியா) 3–4 முறை பிரித்து இடவும்.",
      ],
    },
    tips: {
      en: [
        "Mechanical cono-weeding at 10, 20, and 30 days aerates roots and boosts productive tillers.",
        "Drain field 10–15 days before harvest for uniform grain ripening and easier harvesting.",
      ],
      ta: [
        "நடவு செய்த 10, 20 மற்றும் 30-ஆம் நாட்களில் கோனோவீடர் களைக்கருவி ஓட்டினால் வேர்களுக்கு காற்றோட்டம் கிடைத்து தூர்கள் அதிகரிக்கும்.",
        "அறுவடைக்கு 10–15 நாட்களுக்கு முன் வயலில் நீரை வடித்தால் மணிகள் சீராக முதிர்ச்சியடையும்.",
      ],
    },
  },
  {
    id: "banana-sucker-nutrition",
    categoryId: "banana",
    readTime: { en: "5 min", ta: "5 நிமிடம்" },
    image: "/images/hub/banana.jpg",
    title: {
      en: "Banana Cultivation: Tissue Culture, Bunch Care & Wilt Guard",
      ta: "வாழை சாகுபடி: திசு வளர்ப்பு கன்றுகள், தார் பராமரிப்பு & வாடல் நோய் தடுப்பு",
    },
    summary: {
      en: "Build uniform, high-weight banana bunches with disease-free planting material, desuckering, potassium-rich fertigation, and wind propping.",
      ta: "நோயற்ற திசு வளர்ப்பு கன்றுகள், பக்கக்கன்று நீக்கம், சாம்பல் சத்து உரமிடுதல் மற்றும் முட்டுக் கொடுத்தல்.",
    },
    steps: {
      en: [
        "Use certified tissue-culture plantlets or pared, hot-water-treated sword suckers to prevent Panama wilt and nematodes.",
        "Plant in 45 × 45 × 45 cm pits enriched with 10 kg well-rotted FYM and Trichoderma-enriched neem cake.",
        "Remove unwanted side suckers every 30–40 days until flowering, keeping only 1 healthy follower sucker near harvest.",
        "Provide heavy potassium nutrition during shooting and bunch filling stages via soil drench or drip fertigation.",
        "Cover emerging bunches with perforated polythene sleeves and prop heavy stems with bamboo/casuarina poles.",
      ],
      ta: [
        "பனாமா வாடல் நோய் மற்றும் நூற்புழுக்களைத் தடுக்க சான்றளிக்கப்பட்ட திசு வளர்ப்பு வாழைக் கன்றுகளைப் பயன்படுத்தவும்.",
        "45 × 45 × 45 செ.மீ குழிகளில் 10 கிலோ மக்கிய தொழு உரம் மற்றும் டிரைக்கோடெர்மா கலந்த வேப்பம் புண்ணாக்கு இட்டு நடவு செய்யவும்.",
        "பூக்கும் வரை 30–40 நாட்களுக்கு ஒருமுறை தேவையற்ற பக்கக்கன்றுகளை நீக்கவும்; அறுவடைக்கு அருகில் 1 வாரிசுக் கன்று மட்டும் விடவும்.",
        "குலை தள்ளும் மற்றும் காய் திரட்சி பருவத்தில் சாம்பல் சத்தை (பொட்டாஷ்) போதுமான அளவு இடவும்.",
        "தார்களுக்கு துளையிட்ட பாலித்தீன் உறை போட்டு, காற்றில் சாயாமல் மூங்கில்/சவுக்கு கம்புகளால் முட்டுக் கொடுக்கவும்.",
      ],
    },
    tips: {
      en: [
        "Never flood-irrigate waterlogged clay soils—banana roots suffocate quickly and invite Fusarium wilt.",
        "Cut off the male bud after the last female hand opens to divert energy into finger size.",
      ],
      ta: [
        "வயலில் தண்ணீர் தேங்க விடாதீர்கள்—வாழை வேர்கள் மூச்சுத்திணறி பனாமா வாடல் நோய் வர வாய்ப்புள்ளது.",
        "கடைசி சீப்பு விரிந்த பிறகு ஆண் பூவை (வாழைப்பூ) வெட்டி எடுத்தால் காய்கள் நன்கு பருக்கும்.",
      ],
    },
  },
  {
    id: "tomato-staking-blight",
    categoryId: "tomato",
    readTime: { en: "4 min", ta: "4 நிமிடம்" },
    image: "/images/hub/tomato.jpg",
    title: {
      en: "Tomato Cultivation: Staking, Pruning & Blight Prevention",
      ta: "தக்காளி சாகுபடி: கொடி கட்டுதல், கவாத்து & கருகல் நோய் தடுப்பு",
    },
    summary: {
      en: "Raise sturdy tomato plants with insect-proof nursery nets, raised mulch beds, trellising, and calcium management to avoid blossom end rot.",
      ta: "பூச்சி வலை நாற்றங்கால், உயரப் பாத்தி மூடாக்கு, கம்பி/கம்பு ஊன்றுதல் மற்றும் கால்சியம் மேலாண்மை.",
    },
    steps: {
      en: [
        "Raise seedlings inside 40-mesh insect-proof shade nets for 25–28 days to block whiteflies carrying Leaf Curl Virus.",
        "Transplant onto raised beds covered with silver-black plastic mulch or thick paddy straw.",
        "Install bamboo stakes or twine trellises at 25–30 days and prune lower leaves touching the soil.",
        "Maintain steady soil moisture—erratic wet/dry swings trigger Blossom End Rot and fruit cracking.",
      ],
      ta: [
        "இலை சுருட்டு வைரஸைப் பரப்பும் வெள்ளை ஈக்களைத் தடுக்க 40-மெஷ் பூச்சி வலையில் 25–28 நாட்கள் நாற்று வளர்க்கவும்.",
        "மூடாக்கு அல்லது வைக்கோல் விரித்த உயரப் பாத்திகளில் நாற்றுகளை நடவு செய்யவும்.",
        "நடவு செய்த 25–30 நாளில் மூங்கில் கம்பு அல்லது கம்பிப் பந்தல் அமைத்து மண்ணைத் தொடும் கீழ் இலைகளை நீக்கவும்.",
        "மண் ஈரப்பதத்தைச் சீராக வைத்திருக்கவும்—நீர் ஏற்றத்தாழ்வு பழம் வெடிப்பு மற்றும் அடி அழுகலை ஏற்படுத்தும்.",
      ],
    },
    tips: {
      en: [
        "Install yellow sticky traps (10–12 per acre) early to monitor and trap whiteflies.",
        "Avoid working inside tomato rows when foliage is wet with morning dew.",
      ],
      ta: [
        "வெள்ளை ஈக்களைப் பிடிக்க ஏக்கருக்கு 10–12 மஞ்சள் ஒட்டுப் பொறிகளை ஆரம்பத்திலேயே வைக்கவும்.",
        "காலை பனி ஈரம் இருக்கும்போது தக்காளி செடிகளைத் தொடுவதைத் தவிர்க்கவும்.",
      ],
    },
  },
  {
    id: "coconut-basin-management",
    categoryId: "coconut",
    readTime: { en: "5 min", ta: "5 நிமிடம்" },
    image: "/images/hub/coconut.jpg",
    title: {
      en: "Coconut Farming: Basin Mulching, Micronutrients & Pest Watch",
      ta: "தென்னை சாகுபடி: வட்டப் பாத்தி மூடாக்கு, நுண்ணூட்டம் & காண்டாமிருக வண்டு தடுப்பு",
    },
    summary: {
      en: "Sustain year-round nut yield through circular basin organic mulching, boron/magnesium nutrition, and rhinoceros beetle crown hygiene.",
      ta: "வட்டப் பாத்தி மூடாக்கு, போரான் & மெக்னீசியம் சத்துக்கள் மற்றும் குருத்துப் பூச்சி பாதுகாப்பு.",
    },
    steps: {
      en: [
        "Open a 1.8-meter radius basin around each adult palm twice a year during monsoon onset and post-monsoon.",
        "Incorporate 50 kg compost/FYM, green leaf manure, and buried coconut husks in the basin to store moisture.",
        "Apply recommended N-P-K along with micronutrients (Borax and Magnesium sulfate where deficient) to prevent button shedding.",
        "Inspect palm crowns monthly for V-shaped leaf cuts from rhinoceros beetles and maintain clean manure pits.",
      ],
      ta: [
        "வளர்ந்த தென்னை மரத்தைச் சுற்றி 1.8 மீட்டர் ஆரத்தில் ஆண்டுக்கு இருமுறை வட்டப் பாத்தி எடுக்கவும்.",
        "பாத்தியில் 50 கிலோ மக்கிய தொழு உரம், பசுந்தழை மற்றும் தேங்காய் மட்டைகளைப் புதைத்து ஈரத்தைத் தேக்கவும்.",
        "குரும்பை உதிர்வதைத் தடுக்க பரிந்துரைக்கப்பட்ட NPK உடன் போராக்ஸ் மற்றும் மெக்னீசியம் சல்பேட் நுண்ணூட்டங்களை இடவும்.",
        "மாதம் ஒருமுறை தென்னை குருத்தில் காண்டாமிருக வண்டு சேதம் (V வடிவ வெட்டு) உள்ளதா எனச் சோதிக்கவும்.",
      ],
    },
    tips: {
      en: [
        "Intercropping cocoa, banana, pepper, or turmeric in mature coconut gardens boosts per-acre farm income.",
        "Drip irrigation at 40–60 liters/palm/day during summer keeps nut weight steady.",
      ],
      ta: [
        "தென்னந்தோப்பில் கோக்கோ, வாழை, மிளகு அல்லது மஞ்சள் ஊடுபயிராகப் பயிரிட்டால் கூடுதல் வருமானம் கிடைக்கும்.",
        "கோடையில் ஒரு மரத்திற்கு தினமும் 40–60 லிட்டர் சொட்டு நீர் கொடுத்தால் தேங்காய் எடை குறையாது.",
      ],
    },
  },
  {
    id: "sugarcane-pit-drip",
    categoryId: "sugarcane",
    readTime: { en: "5 min", ta: "5 நிமிடம்" },
    image: "/images/hub/sugarcane.jpg",
    title: {
      en: "Sugarcane Cultivation: SSI Method, Trash Mulching & Earthing-Up",
      ta: "கரும்பு சாகுபடி: ஒற்றை பரு நாற்று (SSI), தோகை மூடாக்கு & மண் அணைத்தல்",
    },
    summary: {
      en: "Save seed cane and water using Sustainable Sugarcane Initiative (SSI) bud-chip seedlings, wide row spacing, and trash mulching.",
      ta: "விதைக் கரும்பு மற்றும் நீரை சேமிக்கும் SSI முறை, அகலப் பார் நடவு மற்றும் கரும்புத் தோகை மூடாக்கு.",
    },
    steps: {
      en: [
        "Use single-bud chip seedlings raised in shade-net pro-trays (25–30 days old) for higher germination and uniform tillering.",
        "Adopt wide row spacing (4–5 feet) to allow sunlight penetration, intercropping with blackgram/soybean, and easy mechanization.",
        "Mulch alternating furrows with dry sugarcane trash instead of burning—it conserves moisture and builds soil carbon.",
        "Perform partial earthing-up at 45 days and full earthing-up at 90–100 days to suppress late shoots and prevent lodging.",
      ],
      ta: [
        "நிழல் வலைக் குடிலில் குழித்தட்டில் வளர்த்த 25–30 நாள் ஒற்றை பரு நாற்றுகளை (SSI) நட்டால் சீரான வளர்ச்சி கிடைக்கும்.",
        "சூரிய ஒளி கிடைக்கவும் உளுந்து ஊடுபயிர் செய்யவும் 4–5 அடி அகலப் பார் நடவு முறையைப் பின்பற்றவும்.",
        "கரும்புத் தோகையை எரிக்காமல் பார்களில் மூடாக்காகப் பரப்பினால் மண் ஈரமும் வளமும் அதிகரிக்கும்.",
        "45-ஆம் நாளில் அரை மண் அணைப்பும், 90–100-ஆம் நாளில் முழு மண் அணைப்பும் செய்யவும்.",
      ],
    },
    tips: {
      en: [
        "Never burn sugarcane trash in the field; shred or decompose it in-situ with bio-decomposers.",
        "Detrash dry lower leaves at month 5 and 7 to reduce scale insects and improve air movement.",
      ],
      ta: [
        "கரும்புத் தோகையை ஒருபோதும் எரிக்காதீர்கள்; வயலிலேயே மட்கச் செய்யுங்கள்.",
        "5 மற்றும் 7-வது மாதங்களில் காய்ந்த கீழ் தோகைகளை உரிப்பதால் பூச்சி தாக்குதல் குறையும்.",
      ],
    },
  },
  {
    id: "vegetable-raised-beds",
    categoryId: "vegetables",
    readTime: { en: "4 min", ta: "4 நிமிடம்" },
    image: "/images/hub/vegetables.jpg",
    title: {
      en: "Profitable Vegetable Farming: Staggered Planting & Nursery Care",
      ta: "லாபகரமான காய்கறி சாகுபடி: கட்டம் கட்டமாக நடவு & நாற்றங்கால் பராமரிப்பு",
    },
    summary: {
      en: "Maximize market returns on brinjal, okra, chilli, and gourds using pro-tray seedlings, raised beds, pheromone traps, and staggered harvests.",
      ta: "கத்திரி, வெண்டை, மிளகாய் மற்றும் கொடி வகைகளில் தரமான நாற்று, உயரப் பாத்தி மற்றும் சந்தை திட்டமிடல்.",
    },
    steps: {
      en: [
        "Grow transplants in coco-peat + vermicompost pro-trays to achieve 95%+ field survival and uniform crop stand.",
        "Prepare 15–20 cm raised beds with basal compost and neem cake for fast root drainage during rains.",
        "Stagger sowing every 15–20 days across plots to supply fresh market harvests steadily and reduce price-crash risk.",
        "Harvest tender vegetables early morning and shade crates immediately to preserve shelf life.",
      ],
      ta: [
        "தென்னை நார் கழிவு + மண்புழு உரம் கலந்த குழித்தட்டுகளில் நாற்று வளர்த்தால் 95% மேல் செடிகள் பிழைக்கும்.",
        "மழைக்காலத்தில் நீர் வடிய 15–20 செ.மீ உயரப் பாத்திகளில் தொழு உரம் & வேப்பம் புண்ணாக்கு இட்டு நடவும்.",
        "சந்தை விலை வீழ்ச்சியைத் தவிர்க்க 15–20 நாட்களுக்கு ஒருமுறை பிரித்து நடவு செய்யவும்.",
        "அதிகாலையில் காய்கறிகளை அறுவடை செய்து நிழலில் வைத்தால் தரம் கெடாமல் இருக்கும்.",
      ],
    },
    tips: {
      en: [
        "Border crops like marigold around vegetable plots trap fruit borers and attract pollinators.",
        "Always keep separate clean crates for diseased/damaged culls.",
      ],
      ta: [
        "வயல் ஓரங்களில் செண்டுமல்லி (சாமந்தி) பயிரிட்டால் காய் துளைப்பான் பூச்சிகள் கட்டுப்படும்.",
        "நோய் தாக்கிய காய்கறிகளை நல்ல காய்கறிகளுடன் கலக்காமல் தனியாக அகற்றவும்.",
      ],
    },
  },
  {
    id: "soil-health-organic-carbon",
    categoryId: "soil",
    readTime: { en: "5 min", ta: "5 நிமிடம்" },
    image: "/images/hub/soil.jpg",
    title: {
      en: "Soil Management: Testing, pH Balance & Green Manuring",
      ta: "மண் மேலாண்மை: மண் பரிசோதனை, கார-அமில சமநிலை & பசுந்தாள் உரம்",
    },
    summary: {
      en: "Healthy soil is living soil—learn how to take a proper composite soil sample, correct pH, and boost soil organic carbon naturally.",
      ta: "சரியான மண் மாதிரி எடுத்தல், மண் pH சரிசெய்தல் மற்றும் தக்கைப்பூண்டு பசுந்தாள் உரமிடுதல்.",
    },
    steps: {
      en: [
        "Collect 8–10 V-shaped soil sub-samples (15 cm depth) across each plot, mix thoroughly, and send 500 g to your soil lab.",
        "Maintain soil pH between 6.0 and 7.5 for optimal nutrient uptake; use agricultural lime for acidic soils or gypsum for sodic soils.",
        "Grow green manure crops (Daincha / Sunhemp) before main planting and plough them in at 45 days (flowering stage).",
        "Minimize deep inversion tillage when soil is overly wet or dry to preserve earthworms and soil structure.",
      ],
      ta: [
        "வயலில் 8–10 இடங்களில் V-வடிவத்தில் 15 செ.மீ ஆழத்தில் மண் எடுத்துக் கலந்து 500 கிராம் மண் பரிசோதனைக்கு அனுப்பவும்.",
        "மண் pH 6.0–7.5 ஆக இருக்க அமில மண்ணுக்கு சுண்ணாம்பும், களர் மண்ணுக்கு ஜிப்சமும் இடவும்.",
        "நடவுக்கு முன் தக்கைப்பூண்டு / சணப்பை பயிரிட்டு 45-ஆம் நாளில் பூக்கும் முன் மடக்கி உழவும்.",
        "மண் மிகவும் ஈரமாகவோ காய்ந்தோ இருக்கும்போது ஆழமாக உழுவதைத் தவிர்த்தால் மண்புழுக்கள் பாதுகாக்கப்படும்.",
      ],
    },
    tips: {
      en: [
        "Organic matter acts like a sponge—every 1% rise in soil organic carbon holds significantly more water per acre.",
        "Apply bio-fertilizers (Rhizobium, Azospirillum, Phosphobacteria) mixed with moist compost, never directly with hot chemical fertilizers.",
      ],
      ta: [
        "மண்ணில் அங்கக சத்து அதிகரித்தால் மழை நீர் மற்றும் பாசன நீர் அதிக நாட்கள் தங்கும்.",
        "உயிர் உரங்களை (அசோஸ்பைரில்லம், பாஸ்போபாக்டீரியா) ரசாயன உரங்களுடன் நேரடியாகக் கலக்காமல் தொழு உரத்துடன் கலந்து இடவும்.",
      ],
    },
  },
  {
    id: "organic-compost-bioinputs",
    categoryId: "organic",
    readTime: { en: "5 min", ta: "5 நிமிடம்" },
    image: "/images/hub/organic.jpg",
    title: {
      en: "Organic Farming: Composting, Panchagavya & Bio-Control",
      ta: "இயற்கை விவசாயம்: மண்புழு உரம், பஞ்சகவ்யா & உயிரியல் பூச்சி கட்டுப்பாடு",
    },
    summary: {
      en: "Build farm self-reliance by turning crop residues and cattle dung into rich vermicompost, Jeevamrutham, and beneficial microbial inputs.",
      ta: "பண்ணைக் கழிவுகளை மண்புழு உரமாக மாற்றுதல், ஜீவாமிர்தம் மற்றும் நன்மை செய்யும் நுண்ணுயிர் பயன்பாடு.",
    },
    steps: {
      en: [
        "Layer green nitrogen-rich weeds/kitchen waste with dry brown straw and cow dung in shaded compost pits (60% moisture).",
        "Use Eisenia fetida earthworms for vermicomposting in 45–60 days under cool shade.",
        "Drench soil monthly with fermented bio-enhancers (like Jeevamrutham) via irrigation water to multiply soil microbes.",
        "Protect natural predators—ladybird beetles, spiders, and parasitic wasps—by avoiding harsh synthetic sprays.",
      ],
      ta: [
        "நிழலான உரக்குழிகளில் பசுந்தழை, உலர்ந்த வைக்கோல் மற்றும் சாணத்தை அடுக்கடுக்காக இட்டு 60% ஈரத்துடன் மட்க விடவும்.",
        "மண்புழுக்களைப் பயன்படுத்தி 45–60 நாட்களில் தரமான மண்புழு உரம் தயாரிக்கவும்.",
        "மாதம் ஒருமுறை பாசன நீருடன் ஜீவாமிர்தம் கொடுத்தால் மண் நுண்ணுயிர்கள் பெருகும்.",
        "கடுமையான ரசாயனங்களைத் தவிர்த்து பொறிவண்டு மற்றும் சிலந்தி போன்ற நன்மை செய்யும் பூச்சிகளைப் பாதுகாக்கவும்.",
      ],
    },
    tips: {
      en: [
        "Keep a diverse flowering border (marigold, cowpea, sunflower) to shelter beneficial insects year-round.",
        "Allow 2–3 years of transition records if aiming for formal organic certification.",
      ],
      ta: [
        "வயல் வரப்புகளில் சாமந்தி, தட்டைப்பயறு, சூரியகாந்தி வளர்த்தால் நன்மை செய்யும் பூச்சிகள் ஆண்டு முழுவதும் இருக்கும்.",
        "இயற்கை சான்றிதழ் பெற 2–3 ஆண்டுகள் பண்ணைப் பதிவுகளை முறையாகப் பராமரிக்கவும்.",
      ],
    },
  },
  {
    id: "irrigation-drip-scheduling",
    categoryId: "irrigation",
    readTime: { en: "4 min", ta: "4 நிமிடம்" },
    image: "/images/hub/irrigation.jpg",
    title: {
      en: "Smart Irrigation: Drip Systems, Fertigation & Moisture Checks",
      ta: "நவீன நீர்ப்பாசனம்: சொட்டு நீர், உரப்பாசனம் & மண் ஈரப்பதம் பரிசோதனை",
    },
    summary: {
      en: "Save 40–60% water and cut weed growth by delivering water and soluble nutrients straight to the active root zone.",
      ta: "வேர்ப் பகுதிக்கு நேரடியாக நீர் மற்றும் கரையும் உரங்களை வழங்கி 40–60% நீரை சேமிக்கும் முறை.",
    },
    steps: {
      en: [
        "Match emitter spacing and discharge rate (2–4 LPH) to soil texture—sandy soils need closer emitters and shorter, frequent runs.",
        "Flush sand and screen filters weekly and flush lateral tail-ends monthly to prevent emitter clogging.",
        "Check soil moisture by hand at 15 cm root depth before switching on pumps rather than irrigating blindly by calendar.",
        "Schedule irrigation early morning or evening during hot months to minimize wind drift and evaporation.",
      ],
      ta: [
        "மண் வகைக்கேற்ப சொட்டுப்பான் இடைவெளி & நீர் அளவை (2–4 LPH) தேர்வு செய்யவும்.",
        "அடைப்பைத் தடுக்க மணல்/வலை வடிகட்டிகளை வாரம் ஒருமுறையும், பக்கவாட்டு குழாய் முனைகளை மாதம் ஒருமுறையும் சுத்தம் செய்யவும்.",
        "பம்ப் போடும் முன் 15 செ.மீ ஆழத்தில் மண் ஈரப்பதத்தை கையால் சோதித்து நீர் பாய்ச்சவும்.",
        "வெயில் காலத்தில் நீர் ஆவியாதலைத் தடுக்க அதிகாலை அல்லது மாலை நேரத்தில் பாசனம் செய்யவும்.",
      ],
    },
    tips: {
      en: [
        "Inject water-soluble fertilizers in the middle third of an irrigation cycle so nutrients stay in the root zone.",
        "Repair lateral leaks promptly—uneven pressure causes patchy crop growth.",
      ],
      ta: [
        "நீரில் கரையும் உரங்களை பாசன நேரத்தின் நடுப்பகுதியில் செலுத்தினால் வேர் மண்டலத்திலேயே சத்துக்கள் தங்கும்.",
        "குழாய் கசிவுகளை உடனுக்குடன் சரிசெய்யவும்.",
      ],
    },
  },
  {
    id: "fertilizer-4r-nutrient",
    categoryId: "fertilizer",
    readTime: { en: "4 min", ta: "4 நிமிடம்" },
    image: "/images/hub/fertilizer.jpg",
    title: {
      en: "Balanced Fertilizer Management: The 4R Nutrient Principle",
      ta: "சமச்சீர் உர மேலாண்மை: சரியான உரம், அளவு, நேரம் & இடம்",
    },
    summary: {
      en: "Maximize crop uptake and prevent groundwater nitrate loss using the Right Source, Right Rate, Right Time, and Right Place.",
      ta: "பயிர்களுக்கு சத்துக்கள் முழுமையாக கிடைக்க 4R உர மேலாண்மை முறைகள்.",
    },
    steps: {
      en: [
        "Right Source: Combine basal organic compost with soil-test-guided NPK and secondary/micronutrients (Zn, B, S, Mg).",
        "Right Rate: Never exceed crop demand—excess nitrogen makes foliage soft and attracts sap-sucking pests and fungi.",
        "Right Time: Apply phosphorus and potash mostly as basal dose; split nitrogen into 2–4 applications matching active growth peaks.",
        "Right Place: Band-place or incorporate fertilizer near active roots and cover with moist soil to stop ammonia volatilization.",
      ],
      ta: [
        "சரியான உரம்: அடியுரமாக தொழு உரத்துடன் மண் பரிசோதனை அடிப்படையில் NPK மற்றும் நுண்ணூட்டங்கள் இடவும்.",
        "சரியான அளவு: அதிக தழைச்சத்து இட்டால் இலைகள் மென்மையாகி சாறு உறிஞ்சும் பூச்சிகள் & பூஞ்சை நோய் அதிகமாகும்.",
        "சரியான நேரம்: மணி & சாம்பல் சத்தை பெரும்பாலும் அடியுரமாகவும், தழைச்சத்தை 2–4 முறை பிரித்தும் இடவும்.",
        "சரியான இடம்: உரத்தை வேர்ப் பகுதி அருகே இட்டு ஈர மண்ணால் மூடினால் சத்து வீணாகாது.",
      ],
    },
    tips: {
      en: [
        "Neem-coated urea slows nitrogen release and improves uptake efficiency in paddy and irrigated crops.",
        "Use our Fertilizer Calculator under Farmer Tools to estimate bag weights per acre.",
      ],
      ta: [
        "வேம்பு பூசிய யூரியா (Neem-coated urea) தழைச்சத்தை மெதுவாக வெளியிட்டு பயிருக்கு முழுமையாகக் கிடைக்கச் செய்யும்.",
        "ஏக்கருக்குத் தேவையான உர மூட்டை அளவை கணக்கிட 'விவசாய கருவிகள் → உரக் கணிப்பான்' பயன்படுத்தவும்.",
      ],
    },
  },
  {
    id: "pest-ipm-scouting",
    categoryId: "pest",
    readTime: { en: "5 min", ta: "5 நிமிடம்" },
    image: "/images/hub/pest.jpg",
    title: {
      en: "Integrated Pest Management (IPM): Traps, Scouting & Thresholds",
      ta: "ஒருங்கிணைந்த பூச்சி மேலாண்மை: பொறிகள், வயல் கண்காணிப்பு & பொருளாதார சேத நிலை",
    },
    summary: {
      en: "Catch pest outbreaks early using sticky traps, pheromone lures, neem formulations, and economic thresholds before spraying.",
      ta: "மஞ்சள்/நீல ஒட்டுப் பொறிகள், இனக்கவர்ச்சிப் பொறிகள் மற்றும் வேம்பு சார்ந்த பாதுகாப்பான கட்டுப்பாடு.",
    },
    steps: {
      en: [
        "Walk your field in a W-pattern twice a week, inspecting leaf undersides and growing tips of at least 20 random plants.",
        "Deploy yellow sticky traps for whiteflies/aphids, blue sticky traps for thrips, and species-specific pheromone traps for borers.",
        "Install T-shaped bird perches (10–15/acre) so insectivorous birds naturally patrol caterpillars.",
        "Apply botanical neem seed kernel extract (NSKE) or Azadirachtin early; reserve selective pesticides only if Economic Threshold Level (ETL) is crossed.",
      ],
      ta: [
        "வாரம் இருமுறை வயலில் W-வடிவத்தில் நடந்து 20 செடிகளின் இலை அடிப்பகுதி மற்றும் குருத்துகளைச் சோதிக்கவும்.",
        "வெள்ளை ஈ/அசுவினிக்கு மஞ்சள் ஒட்டுப் பொறி, இலைப்பேனுக்கு நீலப் பொறி, துளைப்பான்களுக்கு இனக்கவர்ச்சிப் பொறி வைக்கவும்.",
        "புழுக்களைப் பிடிக்கும் பறவைகள் அமர ஏக்கருக்கு 10–15 T-வடிவ பறவை இருக்கைகள் அமைக்கவும்.",
        "ஆரம்ப நிலையிலேயே வேப்பங்கொட்டை கரைசல் (NSKE) தெளிக்கவும்; சேத நிலை (ETL) தாண்டினால் மட்டும் பரிந்துரைக்கப்பட்ட மருந்து தெளிக்கவும்.",
      ],
    },
    tips: {
      en: [
        "Avoid mixing 3–4 pesticides together ('cocktails')—this harms beneficial predators and speeds up pest resistance.",
        "Never spray synthetic insecticides during active midday honeybee pollination.",
      ],
      ta: [
        "3–4 மருந்துகளை ஒன்றாகக் கலந்து தெளிக்காதீர்கள்—அது நன்மை செய்யும் பூச்சிகளை அழித்துவிடும்.",
        "பகலில் தேனீக்கள் மகரந்தச் சேர்க்கை செய்யும்போது பூச்சிக்கொல்லி தெளிக்காதீர்கள்.",
      ],
    },
  },
  {
    id: "disease-prevention-hygiene",
    categoryId: "disease",
    readTime: { en: "5 min", ta: "5 நிமிடம்" },
    image: "/images/hub/disease.jpg",
    title: {
      en: "Crop Disease Prevention: Clean Seed, Airflow & Rotation",
      ta: "பயிர் நோய் தடுப்பு: தரமான விதை, காற்றோட்டம் & வயல் சுகாதாரம்",
    },
    summary: {
      en: "Preventing plant diseases is far cheaper than curing them—master the disease triangle (host, pathogen, environment).",
      ta: "நோய் வந்த பின் மருந்தடிப்பதை விட வரும் முன் தடுப்பதே சிறந்தது—வயல் சுகாதார வழிமுறைகள்.",
    },
    steps: {
      en: [
        "Start with certified disease-free seeds or tolerant hybrids adapted to your region.",
        "Treat seeds with bio-control agents (Trichoderma or Pseudomonas) before sowing.",
        "Space rows properly and remove weeds that harbor viruses, aphids, and whiteflies.",
        "Uproot and bag viral or bacterial-wilted plants immediately—never toss them into irrigation channels or compost heaps.",
        "Rotate plant families across seasons (e.g., Solanaceae -> Legumes -> Cereals) to starve soil-borne pathogens.",
      ],
      ta: [
        "நோய் எதிர்ப்புத் திறன் கொண்ட சான்றளிக்கப்பட்ட தரமான விதைகளைப் பயன்படுத்தவும்.",
        "விதைப்பதற்கு முன் டிரைக்கோடெர்மா அல்லது சூடோமோனாஸ் கொண்டு விதை நேர்த்தி செய்யவும்.",
        "சரியான இடைவெளியில் நடவு செய்து, வைரஸ் மற்றும் பூச்சிகளை வளர்க்கும் களைகளை அகற்றவும்.",
        "வைரஸ் அல்லது வாடல் நோய் தாக்கிய செடிகளை உடனே பிடுங்கி அப்புறப்படுத்தவும்—வாய்க்காலில் போடாதீர்கள்.",
        "ஒரே குடும்பப் பயிர்களைத் தொடர்ந்து பயிரிடாமல் பயறு வகைகள் & தானியங்களுடன் பயிர் சுழற்சி செய்யவும்.",
      ],
    },
    tips: {
      en: [
        "Disinfect pruning knives and secateurs with 70% rubbing alcohol between diseased and healthy plants.",
        "Use AgriCare AI's Leaf Scan early when the very first spot appears to act quickly.",
      ],
      ta: [
        "நோயுற்ற செடியை வெட்டிய கத்தியை 70% ஆல்கஹால் கொண்டு சுத்தம் செய்த பிறகே நல்ல செடியில் பயன்படுத்தவும்.",
        "இலையில் முதல் புள்ளி தெரிந்தவுடனே AgriCare AI மூலம் பரிசோதித்து விரைவாக நடவடிக்கை எடுக்கவும்.",
      ],
    },
  },
];
