export const FERTILIZER_CROPS = [
  {
    id: "rice",
    en: "Rice (Paddy)",
    ta: "நெல்",
    npkPerAcreKg: { n: 50, p: 20, k: 20 },
    splitAdvice: {
      en: "Apply 100% P and 50% K as basal; split N into 3–4 doses (basal, active tillering, panicle initiation, heading) and remaining K at panicle initiation.",
      ta: "மணிச்சத்து 100% & சாம்பல் சத்து 50% அடியுரமாக இடவும்; தழைச்சத்தை 3–4 முறை பிரித்து இடவும்.",
    },
  },
  {
    id: "tomato",
    en: "Tomato (Hybrid)",
    ta: "தக்காளி (வீரிய ஒட்டு)",
    npkPerAcreKg: { n: 60, p: 40, k: 50 },
    splitAdvice: {
      en: "Apply 100% P and 50% each of N & K before transplanting; top-dress remaining N & K at 30 and 50 days after transplanting.",
      ta: "நடவுக்கு முன் முழு மணிச்சத்து & பாதி தழை/சாம்பல் சத்து இடவும்; மீதியை 30 மற்றும் 50-ஆம் நாளில் இடவும்.",
    },
  },
  {
    id: "banana",
    en: "Banana (per acre ~1000 plants)",
    ta: "வாழை (ஏக்கருக்கு ~1000 கன்றுகள்)",
    npkPerAcreKg: { n: 110, p: 35, k: 200 },
    splitAdvice: {
      en: "Apply P at month 3; split N and high K across months 3, 5, and 7 (or weekly through drip fertigation).",
      ta: "3, 5 மற்றும் 7-வது மாதங்களில் தழை மற்றும் அதிக அளவு சாம்பல் சத்தை பிரித்து இடவும்.",
    },
  },
  {
    id: "sugarcane",
    en: "Sugarcane",
    ta: "கரும்பு",
    npkPerAcreKg: { n: 110, p: 25, k: 45 },
    splitAdvice: {
      en: "Apply P in furrows at planting; split N & K at 30, 60, and 90 days during earthing-up.",
      ta: "நடவின்போது மணிச்சத்து இடவும்; 30, 60, 90-ஆம் நாட்களில் மண் அணைக்கும்போது தழை/சாம்பல் சத்து இடவும்.",
    },
  },
  {
    id: "corn",
    en: "Corn (Maize)",
    ta: "மக்காச்சோளம்",
    npkPerAcreKg: { n: 55, p: 25, k: 20 },
    splitAdvice: {
      en: "Apply 25% N, 100% P, 100% K as basal; 50% N at knee-high stage (25–30 days) and 25% N at tasseling (45–50 days).",
      ta: "25% தழை, 100% மணி மற்றும் சாம்பல் சத்து அடியுரமாக; 50% தழைச்சத்து 25–30 நாளில், 25% பூக்கும் முன் இடவும்.",
    },
  },
  {
    id: "potato",
    en: "Potato",
    ta: "உருளைக்கிழங்கு",
    npkPerAcreKg: { n: 60, p: 40, k: 50 },
    splitAdvice: {
      en: "Apply 50% N and 100% P & K at planting; top-dress remaining 50% N at earthing-up (30–35 days).",
      ta: "நடவின்போது பாதி தழை & முழு மணி/சாம்பல் சத்து இடவும்; மீதி தழைச்சத்தை 30-ஆம் நாளில் மண் அணைக்கும்போது இடவும்.",
    },
  },
  {
    id: "pepper",
    en: "Bell Pepper / Chilli",
    ta: "மிளகாய் / குடைமிளகாய்",
    npkPerAcreKg: { n: 48, p: 24, k: 24 },
    splitAdvice: {
      en: "Apply 100% P and 50% K as basal; split N across 30, 60, and 90 days after transplanting.",
      ta: "முழு மணிச்சத்து அடியுரமாக; தழைச்சத்தை 30, 60, 90 நாட்களில் பிரித்து இடவும்.",
    },
  },
];

export const WATER_GUIDE = [
  {
    crop: { en: "Rice (Paddy)", ta: "நெல்" },
    totalWaterMm: "1,100 – 1,250 mm",
    frequency: { en: "AWD every 3–5 days (2–3 cm depth)", ta: "3–5 நாட்களுக்கு ஒருமுறை (2–3 செ.மீ)" },
    criticalStages: {
      en: "Active tillering, Panicle initiation, Flowering & Milky grain stage",
      ta: "தூர் கட்டும் பருவம், கதிர் உருவாகும் பருவம், பூக்கும் & பால் பிடிக்கும் பருவம்",
    },
    tip: {
      en: "Alternate Wetting & Drying (AWD) saves 20–30% water without hurting yield.",
      ta: "காய்ச்சலும் பாய்ச்சலும் முறை 20–30% நீரை சேமிக்கும்.",
    },
  },
  {
    crop: { en: "Banana", ta: "வாழை" },
    totalWaterMm: "1,600 – 2,000 mm",
    frequency: { en: "Drip daily or furrow every 5–7 days", ta: "தினமும் சொட்டு நீர் அல்லது 5–7 நாட்களுக்கு ஒருமுறை" },
    criticalStages: {
      en: "Vegetative establishment, Shooting (flowering), Bunch finger filling",
      ta: "வளர்ச்சிப் பருவம், குலை தள்ளும் பருவம், காய் திரட்சி பருவம்",
    },
    tip: {
      en: "Avoid standing water >24 hours; mulch basins with dried leaves.",
      ta: "24 மணி நேரத்திற்கு மேல் நீர் தேங்க விடாதீர்கள்; மூடாக்கு போடவும்.",
    },
  },
  {
    crop: { en: "Tomato", ta: "தக்காளி" },
    totalWaterMm: "450 – 650 mm",
    frequency: { en: "Drip every 2 days or furrow 6–8 days", ta: "2 நாட்களுக்கு ஒருமுறை சொட்டு நீர்" },
    criticalStages: {
      en: "Flowering, Fruit set, and Rapid fruit enlargement",
      ta: "பூக்கும் பருவம், பிஞ்சு பிடிக்கும் & காய் பருக்கும் பருவம்",
    },
    tip: {
      en: "Sudden heavy watering after dry stress causes fruit cracking.",
      ta: "வறட்சிக்கு பின் திடீரென அதிக நீர் பாய்ச்சினால் பழம் வெடிக்கும்.",
    },
  },
  {
    crop: { en: "Sugarcane", ta: "கரும்பு" },
    totalWaterMm: "1,800 – 2,200 mm",
    frequency: { en: "Every 7–10 days (summer), 12–15 days (cool)", ta: "கோடையில் 7–10 நாள், குளிரில் 12–15 நாள்" },
    criticalStages: {
      en: "Germination (0–35d), Formative tillering (35–100d), Grand growth (100–240d)",
      ta: "முளைப்பு, தூர் வெடிப்பு & பெருவளர்ச்சிப் பருவம்",
    },
    tip: {
      en: "Trash mulching reduces summer evaporation by up to 35%.",
      ta: "கரும்புத் தோகை மூடாக்கு ஆவியாதலை 35% குறைக்கும்.",
    },
  },
  {
    crop: { en: "Coconut (Adult Palm)", ta: "தென்னை (வளர்ந்த மரம்)" },
    totalWaterMm: "40 – 60 L / palm / day (summer)",
    frequency: { en: "Daily drip or basin irrigation every 7 days", ta: "தினசரி சொட்டு நீர் அல்லது வாரம் ஒருமுறை பாத்தி" },
    criticalStages: {
      en: "Summer months (March–June) during button retention & nut filling",
      ta: "கோடை காலம் (மார்ச்–ஜூன்) குரும்பை பிடிப்பு பருவம்",
    },
    tip: {
      en: "Bury coconut husks in the basin to store monsoon rainwater.",
      ta: "வட்டப் பாத்தியில் தென்னை மட்டைகளை புதைத்தால் ஈரம் தங்கும்.",
    },
  },
  {
    crop: { en: "Corn (Maize)", ta: "மக்காச்சோளம்" },
    totalWaterMm: "500 – 650 mm",
    frequency: { en: "Every 8–10 days depending on soil", ta: "மண் வகையைப் பொறுத்து 8–10 நாட்களுக்கு ஒருமுறை" },
    criticalStages: {
      en: "Knee-high stage, Tasseling, Silking & Grain filling",
      ta: "முழங்கால் உயரம், ஆண் பூ & குஞ்சம் வெளிவரும் பருவம்",
    },
    tip: {
      en: "Moisture stress during tasseling/silking sharply cuts cob grain set.",
      ta: "பூக்கும் பருவத்தில் நீர் பற்றாக்குறை ஏற்பட்டால் கதிர் பிடிப்பு குறையும்.",
    },
  },
];

export const CROP_CALENDAR = [
  {
    season: { en: "Kharif / Kuruvai (Jun – Sep)", ta: "கரீப் / குறுவை (ஜூன் – செப்)" },
    crops: [
      {
        name: { en: "Short-duration Rice (105–115d)", ta: "குறுகிய கால நெல் (105–115 நாள்)" },
        sowing: { en: "June – July", ta: "ஜூன் – ஜூலை" },
        harvest: { en: "Sep – Oct", ta: "செப் – அக்" },
      },
      {
        name: { en: "Corn (Maize)", ta: "மக்காச்சோளம்" },
        sowing: { en: "June – July", ta: "ஜூன் – ஜூலை" },
        harvest: { en: "Sep – Oct", ta: "செப் – அக்" },
      },
      {
        name: { en: "Soybean / Blackgram / Greengram", ta: "உளுந்து / பாசிப்பயறு / சோயா" },
        sowing: { en: "June – July", ta: "ஜூன் – ஜூலை" },
        harvest: { en: "Aug – Sep", ta: "ஆக – செப்" },
      },
      {
        name: { en: "Okra, Brinjal & Gourds", ta: "வெண்டை, கத்திரி & கொடி காய்கறிகள்" },
        sowing: { en: "June – Aug", ta: "ஜூன் – ஆக" },
        harvest: { en: "Aug – Nov", ta: "ஆக – நவ" },
      },
    ],
  },
  {
    season: { en: "Rabi / Samba (Aug – Jan)", ta: "ரபி / சம்பா (ஆக – ஜன)" },
    crops: [
      {
        name: { en: "Medium/Long Rice (135–150d)", ta: "சம்பா நெல் (135–150 நாள்)" },
        sowing: { en: "Aug – Sep", ta: "ஆக – செப்" },
        harvest: { en: "Dec – Jan", ta: "டிச – ஜன" },
      },
      {
        name: { en: "Tomato & Bell Pepper / Chilli", ta: "தக்காளி & மிளகாய்" },
        sowing: { en: "Sep – Oct", ta: "செப் – அக்" },
        harvest: { en: "Dec – Mar", ta: "டிச – மார்" },
      },
      {
        name: { en: "Potato (Cool season plains/hills)", ta: "உருளைக்கிழங்கு" },
        sowing: { en: "Oct – Nov", ta: "அக் – நவ" },
        harvest: { en: "Jan – Feb", ta: "ஜன – பிப்" },
      },
      {
        name: { en: "Chickpea / Mustard", ta: "கொண்டைக்கடலை / கடுகு" },
        sowing: { en: "Oct – Nov", ta: "அக் – நவ" },
        harvest: { en: "Feb – Mar", ta: "பிப் – மார்" },
      },
    ],
  },
  {
    season: { en: "Zaid / Navarai / Summer (Jan – May)", ta: "கோடை / நவரை (ஜன – மே)" },
    crops: [
      {
        name: { en: "Summer Pulses (Blackgram / Greengram)", ta: "கோடைப் பயறு வகைகள்" },
        sowing: { en: "Feb – Mar", ta: "பிப் – மார்" },
        harvest: { en: "Apr – May", ta: "ஏப் – மே" },
      },
      {
        name: { en: "Sesame (Gingelly)", ta: "எள்" },
        sowing: { en: "Feb – Mar", ta: "பிப் – மார்" },
        harvest: { en: "May", ta: "மே" },
      },
      {
        name: { en: "Watermelon, Muskmelon & Squash", ta: "தர்பூசணி, முலாம்பழம் & பூசணி" },
        sowing: { en: "Jan – Feb", ta: "ஜன – பிப்" },
        harvest: { en: "Apr – May", ta: "ஏப் – மே" },
      },
      {
        name: { en: "Irrigated Corn / Fodder Sorghum", ta: "இறவை மக்காச்சோளம் / தீவனச் சோளம்" },
        sowing: { en: "Feb – Mar", ta: "பிப் – மார்" },
        harvest: { en: "May", ta: "மே" },
      },
    ],
  },
  {
    season: { en: "Annual / Perennial Planting", ta: "ஆண்டு / பல்லாண்டு பயிர்கள்" },
    crops: [
      {
        name: { en: "Sugarcane (Main & Special seasons)", ta: "கரும்பு (முக்கிய & சிறப்புப் பட்டம்)" },
        sowing: { en: "Dec – Mar / Jul", ta: "டிச – மார் / ஜூலை" },
        harvest: { en: "11 – 12 months", ta: "11 – 12 மாதங்கள்" },
      },
      {
        name: { en: "Banana (Tissue Culture)", ta: "திசு வளர்ப்பு வாழை" },
        sowing: { en: "Jun – Sep / Feb", ta: "ஜூன் – செப் / பிப்" },
        harvest: { en: "11 – 13 months", ta: "11 – 13 மாதங்கள்" },
      },
      {
        name: { en: "Coconut Saplings", ta: "தென்னங்கன்று நடவு" },
        sowing: { en: "Monsoon onset (Jun–Nov)", ta: "பருவமழை (ஜூன்–நவ)" },
        harvest: { en: "Bearing from Yr 4–5", ta: "4–5 ஆண்டில் பலன்" },
      },
    ],
  },
];

export const SOIL_HEALTH_TIPS = [
  {
    title: { en: "Ideal Soil pH Range (6.0 – 7.5)", ta: "சிறந்த மண் pH அளவு (6.0 – 7.5)" },
    detail: {
      en: "Most crops absorb N, P, K, and micronutrients best around neutral pH. Acidic soils (<5.5) benefit from agricultural lime; alkaline/sodic soils (>8.5) benefit from gypsum + organic matter.",
      ta: "பெரும்பாலான பயிர்கள் pH 6.0–7.5 அளவில் சத்துக்களை நன்கு எடுக்கும். அமில மண்ணுக்கு சுண்ணாம்பும், களர் மண்ணுக்கு ஜிப்சமும் உதவும்.",
    },
  },
  {
    title: { en: "Build Soil Organic Carbon (>0.75%)", ta: "மண் கரிம சத்தை உயர்த்துதல்" },
    detail: {
      en: "Add 4–5 tonnes/acre of well-decomposed FYM/compost or plough in green manure (Daincha/Sunhemp) at 45 days to boost microbial life and moisture retention.",
      ta: "ஏக்கருக்கு 4–5 டன் மக்கிய தொழு உரம் அல்லது தக்கைப்பூண்டு பசுந்தாள் உரம் இட்டு மண் நுண்ணுயிரிகளைப் பெருக்குங்கள்.",
    },
  },
  {
    title: { en: "Never Burn Crop Residues", ta: "பயிர் கழிவுகளை எரிக்காதீர்கள்" },
    detail: {
      en: "Burning paddy straw or sugarcane trash destroys surface earthworms, beneficial fungi, and almost all nitrogen and organic carbon.",
      ta: "வைக்கோல் அல்லது தோகையை எரிப்பதால் மண் புழுக்கள், நன்மை செய்யும் பூஞ்சைகள் மற்றும் தழைச்சத்து முற்றிலும் அழியும்.",
    },
  },
  {
    title: { en: "Protect Soil With Continuous Cover", ta: "மண்ணை மூடாக்கு மூலம் பாதுகாத்தல்" },
    detail: {
      en: "Bare soil heats up past 40°C in summer and crusts during rain. Use straw mulch, live cover crops, or intercrops like cowpea.",
      ta: "வெற்று நிலம் வெயிலில் காய்ந்து இறுகும். வைக்கோல் மூடாக்கு அல்லது தட்டைப்பயறு ஊடுபயிர் மூலம் மண்ணைப் பாதுகாக்கவும்.",
    },
  },
];
