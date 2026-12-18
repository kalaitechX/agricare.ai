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
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1536617621572-1d5f1e6269a0?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "High-Yield Rice Cultivation & SRI Best Practices",
      ta: "அதிக மகசூல் நெல் சாகுபடி மற்றும் ஒற்றை நாற்று நடவு முறை",
    },
    summary: {
      en: "Step-by-step nursery preparation, young seedling transplanting (14 days), alternate wetting and drying (AWD), and split nitrogen scheduling for stronger tillers.",
      ta: "14 நாள் இளம் நாற்று நடவு, காய்ச்சலும் பாய்ச்சலுமான நீர்ப்பாசனம் மற்றும் பிரித்து தழைச்சத்து இடும் முறைகள்.",
    },
    steps: [
      "Select high-yielding, blast-tolerant paddy varieties suited to your local season (Kuruvai, Samba, or Kharif).",
      "Prepare raised nursery beds and treat seeds with Pseudomonas fluorescens before soaking and sprouting.",
      "Transplant 14–16 day old single seedlings at 25 × 25 cm spacing (SRI) or 20 × 15 cm in conventional transplanting.",
      "Practice Alternate Wetting and Drying (AWD) during vegetative phase; maintain shallow 2–3 cm water during panicle initiation and flowering.",
      "Apply nitrogen (Urea) in 3–4 split doses guided by a Leaf Color Chart (LCC) rather than all at once.",
    ],
    tips: [
      "Mechanical cono-weeding at 10, 20, and 30 days aerates roots and boosts productive tillers.",
      "Drain field 10–15 days before harvest for uniform grain ripening and easier harvesting.",
    ],
  },
  {
    id: "banana-sucker-nutrition",
    categoryId: "banana",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Banana Cultivation: Tissue Culture, Bunch Care & Wilt Guard",
      ta: "வாழை சாகுபடி: திசு வளர்ப்பு கன்றுகள், தார் பராமரிப்பு & வாடல் நோய் தடுப்பு",
    },
    summary: {
      en: "Build uniform, high-weight banana bunches with disease-free planting material, desuckering, potassium-rich fertigation, and wind propping.",
      ta: "நோயற்ற திசு வளர்ப்பு கன்றுகள், பக்கக்கன்று நீக்கம், சாம்பல் சத்து உரமிடுதல் மற்றும் முட்டுக் கொடுத்தல்.",
    },
    steps: [
      "Use certified tissue-culture plantlets or pared, hot-water-treated sword suckers to prevent Panama wilt and nematodes.",
      "Plant in 45 × 45 × 45 cm pits enriched with 10 kg well-rotted FYM and Trichoderma-enriched neem cake.",
      "Remove unwanted side suckers every 30–40 days until flowering, keeping only 1 healthy follower sucker near harvest.",
      "Provide heavy potassium nutrition during shooting and bunch filling stages via soil drench or drip fertigation.",
      "Cover emerging bunches with perforated polythene sleeves and prop heavy stems with bamboo/casuarina poles.",
    ],
    tips: [
      "Never flood-irrigate waterlogged clay soils—banana roots suffocate quickly and invite Fusarium wilt.",
      "Cut off the male bud after the last female hand opens to divert energy into finger size.",
    ],
  },
  {
    id: "tomato-staking-blight",
    categoryId: "tomato",
    readTime: "4 min",
    image:
      "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Tomato Cultivation: Staking, Pruning & Blight Prevention",
      ta: "தக்காளி சாகுபடி: கொடி கட்டுதல், கவாத்து & கருகல் நோய் தடுப்பு",
    },
    summary: {
      en: "Raise sturdy tomato plants with insect-proof nursery nets, raised mulch beds, trellising, and calcium management to avoid blossom end rot.",
      ta: "பூச்சி வலை நாற்றங்கால், உயரப் பாத்தி மூடாக்கு, கம்பி/கம்பு ஊன்றுதல் மற்றும் கால்சியம் மேலாண்மை.",
    },
    steps: [
      "Raise seedlings inside 40-mesh insect-proof shade nets for 25–28 days to block whiteflies carrying Leaf Curl Virus.",
      "Transplant onto raised beds covered with silver-black plastic mulch or thick paddy straw.",
      "Install bamboo stakes or twine trellises at 25–30 days and prune lower leaves touching the soil.",
      "Maintain steady soil moisture—erratic wet/dry swings trigger Blossom End Rot and fruit cracking.",
    ],
    tips: [
      "Install yellow sticky traps (10–12 per acre) early to monitor and trap whiteflies.",
      "Avoid working inside tomato rows when foliage is wet with morning dew.",
    ],
  },
  {
    id: "coconut-basin-management",
    categoryId: "coconut",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Coconut Farming: Basin Mulching, Micronutrients & Pest Watch",
      ta: "தென்னை சாகுபடி: வட்டப் பாத்தி மூடாக்கு, நுண்ணூட்டம் & காண்டாமிருக வண்டு தடுப்பு",
    },
    summary: {
      en: "Sustain year-round nut yield through circular basin organic mulching, boron/magnesium nutrition, and rhinoceros beetle crown hygiene.",
      ta: "வட்டப் பாத்தி மூடாக்கு, போரான் & மெக்னீசியம் சத்துக்கள் மற்றும் குருத்துப் பூச்சி பாதுகாப்பு.",
    },
    steps: [
      "Open a 1.8-meter radius basin around each adult palm twice a year during monsoon onset and post-monsoon.",
      "Incorporate 50 kg compost/FYM, green leaf manure, and buried coconut husks in the basin to store moisture.",
      "Apply recommended N-P-K along with micronutrients (Borax and Magnesium sulfate where deficient) to prevent button shedding.",
      "Inspect palm crowns monthly for V-shaped leaf cuts from rhinoceros beetles and maintain clean manure pits.",
    ],
    tips: [
      "Intercropping cocoa, banana, pepper, or turmeric in mature coconut gardens boosts per-acre farm income.",
      "Drip irrigation at 40–60 liters/palm/day during summer keeps nut weight steady.",
    ],
  },
  {
    id: "sugarcane-pit-drip",
    categoryId: "sugarcane",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1597916829826-02e5bb4a54e0?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Sugarcane Cultivation: SSI Method, Trash Mulching & Earthing-Up",
      ta: "கரும்பு சாகுபடி: ஒற்றை பரு நாற்று (SSI), தோகை மூடாக்கு & மண் அணைத்தல்",
    },
    summary: {
      en: "Save seed cane and water using Sustainable Sugarcane Initiative (SSI) bud-chip seedlings, wide row spacing, and trash mulching.",
      ta: "விதைக் கரும்பு மற்றும் நீரை சேமிக்கும் SSI முறை, அகலப் பார் நடவு மற்றும் கரும்புத் தோகை மூடாக்கு.",
    },
    steps: [
      "Use single-bud chip seedlings raised in shade-net pro-trays (25–30 days old) for higher germination and uniform tillering.",
      "Adopt wide row spacing (4–5 feet) to allow sunlight penetration, intercropping with blackgram/soybean, and easy mechanization.",
      "Mulch alternating furrows with dry sugarcane trash instead of burning—it conserves moisture and builds soil carbon.",
      "Perform partial earthing-up at 45 days and full earthing-up at 90–100 days to suppress late shoots and prevent lodging.",
    ],
    tips: [
      "Never burn sugarcane trash in the field; shred or decompose it in-situ with bio-decomposers.",
      "Detrash dry lower leaves at month 5 and 7 to reduce scale insects and improve air movement.",
    ],
  },
  {
    id: "vegetable-raised-beds",
    categoryId: "vegetables",
    readTime: "4 min",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Profitable Vegetable Farming: Staggered Planting & Nursery Care",
      ta: "லாபகரமான காய்கறி சாகுபடி: கட்டம் கட்டமாக நடவு & நாற்றங்கால் பராமரிப்பு",
    },
    summary: {
      en: "Maximize market returns on brinjal, okra, chilli, and gourds using pro-tray seedlings, raised beds, pheromone traps, and staggered harvests.",
      ta: "கத்திரி, வெண்டை, மிளகாய் மற்றும் கொடி வகைகளில் தரமான நாற்று, உயரப் பாத்தி மற்றும் சந்தை திட்டமிடல்.",
    },
    steps: [
      "Grow transplants in coco-peat + vermicompost pro-trays to achieve 95%+ field survival and uniform crop stand.",
      "Prepare 15–20 cm raised beds with basal compost and neem cake for fast root drainage during rains.",
      "Stagger sowing every 15–20 days across plots to supply fresh market harvests steadily and reduce price-crash risk.",
      "Harvest tender vegetables early morning and shade crates immediately to preserve shelf life.",
    ],
    tips: [
      "Border crops like marigold around vegetable plots trap fruit borers and attract pollinators.",
      "Always keep separate clean crates for diseased/damaged culls.",
    ],
  },
  {
    id: "soil-health-organic-carbon",
    categoryId: "soil",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Soil Management: Testing, pH Balance & Green Manuring",
      ta: "மண் மேலாண்மை: மண் பரிசோதனை, கார-அமில சமநிலை & பசுந்தாள் உரம்",
    },
    summary: {
      en: "Healthy soil is living soil—learn how to take a proper composite soil sample, correct pH, and boost soil organic carbon naturally.",
      ta: "சரியான மண் மாதிரி எடுத்தல், மண் pH சரிசெய்தல் மற்றும் தக்கைப்பூண்டு பசுந்தாள் உரமிடுதல்.",
    },
    steps: [
      "Collect 8–10 V-shaped soil sub-samples (15 cm depth) across each plot, mix thoroughly, and send 500 g to your soil lab.",
      "Maintain soil pH between 6.0 and 7.5 for optimal nutrient uptake; use agricultural lime for acidic soils or gypsum for sodic soils.",
      "Grow green manure crops (Daincha / Sunhemp) before main planting and plough them in at 45 days (flowering stage).",
      "Minimize deep inversion tillage when soil is overly wet or dry to preserve earthworms and soil structure.",
    ],
    tips: [
      "Organic matter acts like a sponge—every 1% rise in soil organic carbon holds significantly more water per acre.",
      "Apply bio-fertilizers (Rhizobium, Azospirillum, Phosphobacteria) mixed with moist compost, never directly with hot chemical fertilizers.",
    ],
  },
  {
    id: "organic-compost-bioinputs",
    categoryId: "organic",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Organic Farming: Composting, Panchagavya & Bio-Control",
      ta: "இயற்கை விவசாயம்: மண்புழு உரம், பஞ்சகவ்யா & உயிரியல் பூச்சி கட்டுப்பாடு",
    },
    summary: {
      en: "Build farm self-reliance by turning crop residues and cattle dung into rich vermicompost, Jeevamrutham, and beneficial microbial inputs.",
      ta: "பண்ணைக் கழிவுகளை மண்புழு உரமாக மாற்றுதல், ஜீவாமிர்தம் மற்றும் நன்மை செய்யும் நுண்ணுயிர் பயன்பாடு.",
    },
    steps: [
      "Layer green nitrogen-rich weeds/kitchen waste with dry brown straw and cow dung in shaded compost pits (60% moisture).",
      "Use Eisenia fetida earthworms for vermicomposting in 45–60 days under cool shade.",
      "Drench soil monthly with fermented bio-enhancers (like Jeevamrutham) via irrigation water to multiply soil microbes.",
      "Protect natural predators—ladybird beetles, spiders, and parasitic wasps—by avoiding harsh synthetic sprays.",
    ],
    tips: [
      "Keep a diverse flowering border (marigold, cowpea, sunflower) to shelter beneficial insects year-round.",
      "Allow 2–3 years of transition records if aiming for formal organic certification.",
    ],
  },
  {
    id: "irrigation-drip-scheduling",
    categoryId: "irrigation",
    readTime: "4 min",
    image:
      "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Smart Irrigation: Drip Systems, Fertigation & Moisture Checks",
      ta: "நவீன நீர்ப்பாசனம்: சொட்டு நீர், உரப்பாசனம் & மண் ஈரப்பதம் பரிசோதனை",
    },
    summary: {
      en: "Save 40–60% water and cut weed growth by delivering water and soluble nutrients straight to the active root zone.",
      ta: "வேர்ப் பகுதிக்கு நேரடியாக நீர் மற்றும் கரையும் உரங்களை வழங்கி 40–60% நீரை சேமிக்கும் முறை.",
    },
    steps: [
      "Match emitter spacing and discharge rate (2–4 LPH) to soil texture—sandy soils need closer emitters and shorter, frequent runs.",
      "Flush sand and screen filters weekly and flush lateral tail-ends monthly to prevent emitter clogging.",
      "Check soil moisture by hand at 15 cm root depth before switching on pumps rather than irrigating blindly by calendar.",
      "Schedule irrigation early morning or evening during hot months to minimize wind drift and evaporation.",
    ],
    tips: [
      "Inject water-soluble fertilizers in the middle third of an irrigation cycle so nutrients stay in the root zone.",
      "Repair lateral leaks promptly—uneven pressure causes patchy crop growth.",
    ],
  },
  {
    id: "fertilizer-4r-nutrient",
    categoryId: "fertilizer",
    readTime: "4 min",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Balanced Fertilizer Management: The 4R Nutrient Principle",
      ta: "சமச்சீர் உர மேலாண்மை: சரியான உரம், அளவு, நேரம் & இடம்",
    },
    summary: {
      en: "Maximize crop uptake and prevent groundwater nitrate loss using the Right Source, Right Rate, Right Time, and Right Place.",
      ta: "பயிர்களுக்கு சத்துக்கள் முழுமையாக கிடைக்க 4R உர மேலாண்மை முறைகள்.",
    },
    steps: [
      "Right Source: Combine basal organic compost with soil-test-guided NPK and secondary/micronutrients (Zn, B, S, Mg).",
      "Right Rate: Never exceed crop demand—excess nitrogen makes foliage soft and attracts sap-sucking pests and fungi.",
      "Right Time: Apply phosphorus and potash mostly as basal dose; split nitrogen into 2–4 applications matching active growth peaks.",
      "Right Place: Band-place or incorporate fertilizer near active roots and cover with moist soil to stop ammonia volatilization.",
    ],
    tips: [
      "Neem-coated urea slows nitrogen release and improves uptake efficiency in paddy and irrigated crops.",
      "Use our Fertilizer Calculator under Farmer Tools to estimate bag weights per acre.",
    ],
  },
  {
    id: "pest-ipm-scouting",
    categoryId: "pest",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Integrated Pest Management (IPM): Traps, Scouting & Thresholds",
      ta: "ஒருங்கிணைந்த பூச்சி மேலாண்மை: பொறிகள், வயல் கண்காணிப்பு & பொருளாதார சேத நிலை",
    },
    summary: {
      en: "Catch pest outbreaks early using sticky traps, pheromone lures, neem formulations, and economic thresholds before spraying.",
      ta: "மஞ்சள்/நீல ஒட்டுப் பொறிகள், இனக்கவர்ச்சிப் பொறிகள் மற்றும் வேம்பு சார்ந்த பாதுகாப்பான கட்டுப்பாடு.",
    },
    steps: [
      "Walk your field in a W-pattern twice a week, inspecting leaf undersides and growing tips of at least 20 random plants.",
      "Deploy yellow sticky traps for whiteflies/aphids, blue sticky traps for thrips, and species-specific pheromone traps for borers.",
      "Install T-shaped bird perches (10–15/acre) so insectivorous birds naturally patrol caterpillars.",
      "Apply botanical neem seed kernel extract (NSKE) or Azadirachtin early; reserve selective pesticides only if Economic Threshold Level (ETL) is crossed.",
    ],
    tips: [
      "Avoid mixing 3–4 pesticides together ('cocktails')—this harms beneficial predators and speeds up pest resistance.",
      "Never spray synthetic insecticides during active midday honeybee pollination.",
    ],
  },
  {
    id: "disease-prevention-hygiene",
    categoryId: "disease",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=900&q=80",
    title: {
      en: "Crop Disease Prevention: Clean Seed, Airflow & Rotation",
      ta: "பயிர் நோய் தடுப்பு: தரமான விதை, காற்றோட்டம் & வயல் சுகாதாரம்",
    },
    summary: {
      en: "Preventing plant diseases is far cheaper than curing them—master the disease triangle (host, pathogen, environment).",
      ta: "நோய் வந்த பின் மருந்தடிப்பதை விட வரும் முன் தடுப்பதே சிறந்தது—வயல் சுகாதார வழிமுறைகள்.",
    },
    steps: [
      "Start with certified disease-free seeds or tolerant hybrids adapted to your region.",
      "Treat seeds with bio-control agents (Trichoderma or Pseudomonas) before sowing.",
      "Space rows properly and remove weeds that harbor viruses, aphids, and whiteflies.",
      "Uproot and bag viral or bacterial-wilted plants immediately—never toss them into irrigation channels or compost heaps.",
      "Rotate plant families across seasons (e.g., Solanaceae -> Legumes -> Cereals) to starve soil-borne pathogens.",
    ],
    tips: [
      "Disinfect pruning knives and secateurs with 70% rubbing alcohol between diseased and healthy plants.",
      "Use AgriCare AI's Leaf Scan early when the very first spot appears to act quickly.",
    ],
  },
];

