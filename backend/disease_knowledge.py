import re
from typing import Any, Dict, List, Tuple

from disease_knowledge_ta import (
    CROP_DISPLAY_NAMES_TA,
    DISEASE_TRANSLATIONS_TA,
    HEALTHY_TA,
    TREATMENT_DISCLAIMER_TA,
)

TREATMENT_DISCLAIMER = (
    "Important: Verify chemical selection, local registration, mixing ratios, and exact "
    "dosage with your local Agricultural Extension Officer (KVK/State Agriculture Department) "
    "and follow the official product label instructions before application."
)

# Canonical disease database covering all 38 PlantVillage classes across 14 crops.
# Note: Only well-established, widely documented agricultural active ingredients are listed;
# brand names and unverified chemical dosages are intentionally omitted.
DISEASE_DATABASE: Dict[str, Dict[str, Any]] = {
    "apple|apple_scab": {
        "crop": "Apple",
        "disease_name": "Apple Scab",
        "status": "diseased",
        "cause": "Fungal infection caused by Venturia inaequalis, favored by cool, wet spring weather.",
        "symptoms": [
            "Olive-green to dark brown velvety spots on young leaves and fruit.",
            "Infected leaves may curl, yellow, and drop prematurely.",
            "Scabby, cracked lesions on mature apples reducing fruit quality.",
        ],
        "organic_treatment": [
            "Apply wettable sulfur or lime-sulfur sprays during early bud-break where permitted by organic standards.",
            "Remove and compost/destroy fallen infected leaves in autumn to cut overwintering spores.",
            "Prune canopy to improve airflow and speed up leaf drying after rain.",
        ],
        "recommended_treatment": [
            "Combine cultural sanitation (fallen leaf removal) with protective fungicide coverage during spring rain periods.",
            "Rotate fungicide modes of action to prevent pathogen resistance.",
        ],
        "active_ingredients": ["Captan", "Mancozeb", "Sulfur (wettable)", "Myclobutanil"],
        "prevention": [
            "Plant scab-resistant apple cultivars.",
            "Avoid overhead irrigation; water at the root zone in morning hours.",
            "Rake and remove leaf litter beneath trees after leaf fall.",
        ],
        "safety_precautions": [
            "Wear chemical-resistant gloves, protective eyewear, and a mask when mixing or spraying.",
            "Avoid sulfur application during temperatures above 30°C to prevent leaf burn.",
            "Observe pre-harvest intervals (PHI) printed on the label.",
        ],
    },
    "apple|black_rot": {
        "crop": "Apple",
        "disease_name": "Black Rot (Frogeye Leaf Spot)",
        "status": "diseased",
        "cause": "Fungal pathogen Botryosphaeria obtusa surviving in mummified fruit and dead bark cankers.",
        "symptoms": [
            "Small purple flecks on leaves enlarging into circular brown lesions with purple margins ('frogeye' pattern).",
            "Expanding firm brown-to-black rot on fruit, often near the blossom end.",
            "Sunken reddish-brown cankers on branches and twigs.",
        ],
        "organic_treatment": [
            "Prune out dead wood, cankers, and mummified fruits well below visible infection margins.",
            "Use copper-based sprays cautiously during dormant/early growth stages if approved for organic orchards.",
        ],
        "recommended_treatment": [
            "Sanitize orchard by removing mummified fruit and pruned dead limbs from the orchard floor.",
            "Apply registered protective fungicides from petal fall through summer cover sprays if infection pressure is high.",
        ],
        "active_ingredients": ["Captan", "Thiophanate-methyl", "Copper hydroxide"],
        "prevention": [
            "Keep trees vigorous with balanced fertilization and proper pruning.",
            "Control insects and mechanical bark injuries that serve as entry points.",
            "Never leave pruned diseased branches in piles near the orchard.",
        ],
        "safety_precautions": [
            "Disinfect pruning tools between cuts on infected limbs using 70% alcohol or diluted bleach solution.",
            "Wear gloves, long sleeves, and eye protection during spraying.",
        ],
    },
    "apple|cedar_apple_rust": {
        "crop": "Apple",
        "disease_name": "Cedar Apple Rust",
        "status": "diseased",
        "cause": "Fungal pathogen Gymnosporangium juniperi-virginianae requiring both apple/crabapple and cedar/juniper hosts.",
        "symptoms": [
            "Bright yellow-orange spots on the upper leaf surface.",
            "Small tube-like spore structures on the underside of lesions later in summer.",
            "Severe infection causes premature defoliation and blemished fruit.",
        ],
        "organic_treatment": [
            "Apply wettable sulfur protectant sprays starting at pink-bud stage through petal fall.",
            "Remove nearby wild eastern red cedar galls before spring rain if feasible.",
        ],
        "recommended_treatment": [
            "Time preventive fungicide sprays from pink bud through 2–3 weeks after petal fall when orange cedar galls release spores.",
        ],
        "active_ingredients": ["Myclobutanil", "Mancozeb", "Sulfur"],
        "prevention": [
            "Choose rust-resistant apple varieties.",
            "Separate new apple plantings from juniper/cedar windbreaks where practical.",
        ],
        "safety_precautions": [
            "Avoid spraying during active bee foraging during full bloom.",
            "Follow personal protective equipment (PPE) instructions on the product label.",
        ],
    },
    "cherry|powdery_mildew": {
        "crop": "Cherry",
        "disease_name": "Powdery Mildew",
        "status": "diseased",
        "cause": "Fungal pathogen Podosphaera clandestina thriving in warm days, cool nights, and shaded humid canopies.",
        "symptoms": [
            "White, powdery fungal growth on young leaves, shoot tips, and occasionally fruit.",
            "Upward curling and distortion of new leaves.",
            "Stunted terminal shoot growth.",
        ],
        "organic_treatment": [
            "Apply horticultural oil, potassium bicarbonate, or wettable sulfur sprays at first sign of mildew.",
            "Prune dense water sprouts and interior shoots to boost air circulation and sunlight.",
        ],
        "recommended_treatment": [
            "Begin protectant sprays at petal fall or shuck split if mildew history exists.",
            "Alternate fungicide chemistry groups to prevent powdery mildew resistance.",
        ],
        "active_ingredients": ["Sulfur", "Potassium bicarbonate", "Myclobutanil", "Azoxystrobin"],
        "prevention": [
            "Avoid excessive nitrogen fertilization that promotes lush, susceptible shoots.",
            "Keep weeds down under trees to reduce micro-humidity.",
        ],
        "safety_precautions": [
            "Do not apply sulfur within 2 weeks of horticultural oil sprays to avoid phytotoxicity.",
            "Wear protective gear and avoid inhaling spray mist.",
        ],
    },
    "corn|cercospora_leaf_spot": {
        "crop": "Corn (Maize)",
        "disease_name": "Gray Leaf Spot (Cercospora Leaf Spot)",
        "status": "diseased",
        "cause": "Fungal pathogen Cercospora zeae-maydis surviving in surface corn residue under warm, humid weather.",
        "symptoms": [
            "Small pinpoint spots expanding into long, rectangular, tan-to-gray lesions bounded by leaf veins.",
            "Lesions coalesce, turning entire lower leaves gray-brown and dry.",
            "Premature leaf death reduces grain fill and increases stalk lodging risk.",
        ],
        "organic_treatment": [
            "Incorporate or shred infected crop residue after harvest to accelerate decomposition.",
            "Rotate out of corn for at least 1–2 seasons with non-host crops like legumes.",
        ],
        "recommended_treatment": [
            "Evaluate disease severity around tasseling (VT–R1); apply foliar fungicide only if economic threshold and hybrid susceptibility warrant it.",
        ],
        "active_ingredients": ["Azoxystrobin", "Propiconazole", "Pyraclostrobin"],
        "prevention": [
            "Select corn hybrids rated high for Gray Leaf Spot resistance.",
            "Practice crop rotation and residue management.",
        ],
        "safety_precautions": [
            "Use calibrated sprayers and full PPE when applying foliar fungicides.",
            "Keep spray drift away from waterways and neighboring crops.",
        ],
    },
    "corn|common_rust": {
        "crop": "Corn (Maize)",
        "disease_name": "Common Rust",
        "status": "diseased",
        "cause": "Fungal pathogen Puccinia sorghi spread by windborne spores in moderate temperatures (16–23°C) and high humidity.",
        "symptoms": [
            "Brick-red to cinnamon-brown oval pustules scattered on both upper and lower leaf surfaces.",
            "Pustules rupture the leaf epidermis and release powdery rusty spores.",
            "Severe outbreaks cause yellowing and premature drying of foliage.",
        ],
        "organic_treatment": [
            "Encourage strong plant nutrition and remove heavily infected lower leaves in small sweet-corn plots.",
            "Sulfur-based protectants may help suppress early spread in specialty organic sweet corn.",
        ],
        "recommended_treatment": [
            "Field corn rarely needs fungicide unless severe early infection occurs on susceptible hybrids; sweet corn may benefit from targeted protectants prior to silking.",
        ],
        "active_ingredients": ["Azoxystrobin", "Propiconazole", "Mancozeb"],
        "prevention": [
            "Plant rust-resistant corn hybrids or sweet corn varieties.",
            "Plant early in the season so plants mature before peak spore loads arrive.",
        ],
        "safety_precautions": [
            "Follow harvest interval rules especially for fresh sweet corn.",
            "Wear mask and gloves during application.",
        ],
    },
    "corn|northern_leaf_blight": {
        "crop": "Corn (Maize)",
        "disease_name": "Northern Corn Leaf Blight",
        "status": "diseased",
        "cause": "Fungal pathogen Exserohilum turcicum overwintering in corn debris and spreading in wet, mild weather.",
        "symptoms": [
            "Long, elliptical, 'cigar-shaped' grayish-green to tan lesions (2.5–15 cm long).",
            "Lesions start on lower leaves and progress upward toward ear leaves.",
            "Dark olive-gray spore growth visible inside lesions during humid mornings.",
        ],
        "organic_treatment": [
            "Rotate crops and manage previous season's corn stubble via composting or soil incorporation.",
            "Ensure adequate potassium nutrition to support leaf strength.",
        ],
        "recommended_treatment": [
            "If lesions reach the ear leaf before or during pollination on susceptible hybrids, consult local extension guidance on foliar fungicide timing.",
        ],
        "active_ingredients": ["Azoxystrobin", "Propiconazole", "Mancozeb"],
        "prevention": [
            "Grow hybrids carrying genetic resistance (Ht genes / polygenic resistance).",
            "Rotate corn with soybean, pulses, or other non-grass crops.",
        ],
        "safety_precautions": [
            "Observe label re-entry intervals (REI) before entering sprayed fields.",
            "Avoid spraying when wind speeds exceed safe limits.",
        ],
    },
    "grape|black_rot": {
        "crop": "Grape",
        "disease_name": "Grape Black Rot",
        "status": "diseased",
        "cause": "Fungal pathogen Guignardia bidwellii overwintering in shriveled 'mummified' berries on vines or soil.",
        "symptoms": [
            "Reddish-brown circular leaf spots with dark borders and tiny black dot fruiting bodies.",
            "Elongated black lesions on young shoots and tendrils.",
            "Infected berries turn brown, shrivel rapidly, and become hard black 'mummies'.",
        ],
        "organic_treatment": [
            "Remove all mummified berries from vines and ground during winter pruning.",
            "Prune and train vines for open canopy airflow and rapid sunlight drying.",
            "Copper-based sprays can offer partial suppression when applied preventively.",
        ],
        "recommended_treatment": [
            "Protect developing clusters from immediate pre-bloom through 4–6 weeks post-bloom when berries are most susceptible.",
        ],
        "active_ingredients": ["Mancozeb", "Captan", "Myclobutanil", "Copper hydroxide"],
        "prevention": [
            "Strict vineyard sanitation (removing mummies and infected canes).",
            "Control weeds under trellis rows to reduce humidity.",
        ],
        "safety_precautions": [
            "Copper can cause foliage injury on sensitive grape varieties under cool wet weather—check label guidance.",
            "Use gloves, goggles, and respirator protection as instructed.",
        ],
    },
    "grape|esca": {
        "crop": "Grape",
        "disease_name": "Esca (Black Measles)",
        "status": "diseased",
        "cause": "Complex of wood-inhabiting fungi (Phaeomoniella, Phaeoacremonium, Fomitiporia) entering through pruning wounds.",
        "symptoms": [
            "'Tiger-stripe' interveinal yellowing or reddening on leaves that turns necrotic.",
            "Small dark specks ('measles') on ripening grape berries.",
            "Dark vascular streaking inside cut vine trunks or cordons.",
        ],
        "organic_treatment": [
            "Prune during dry weather and protect large pruning cuts with Trichoderma-based wound dressings.",
            "Remove and burn or dispose of dead/severely affected cordons away from the vineyard.",
        ],
        "recommended_treatment": [
            "No chemical spray cures established trunk infection; management focuses on pruning wound protection and trunk renewal.",
        ],
        "active_ingredients": ["Trichoderma spp. (biological wound protectant)"],
        "prevention": [
            "Delay winter pruning until late dormancy when bleeding sap minimizes spore entry.",
            "Sanitize pruning shears between vines.",
            "Avoid making unnecessary large trunk cuts.",
        ],
        "safety_precautions": [
            "Wear eye and hand protection when using pruning saws and wound sealants.",
            "Dispose of infected wood safely rather than chipping it onto the vineyard floor.",
        ],
    },
    "grape|leaf_blight": {
        "crop": "Grape",
        "disease_name": "Isariopsis Leaf Spot (Leaf Blight)",
        "status": "diseased",
        "cause": "Fungal pathogen Pseudocercospora vitis favored by warm, humid late-season conditions.",
        "symptoms": [
            "Irregular dark brown to reddish spots scattered across older grape leaves.",
            "Yellow halo around lesions, followed by early leaf yellowing and drop.",
            "Dark fuzzy spore mats on the leaf underside in high humidity.",
        ],
        "organic_treatment": [
            "Collect and destroy fallen infected leaves to reduce inoculum.",
            "Apply copper hydroxide or Bordeaux mixture preventively where permitted.",
        ],
        "recommended_treatment": [
            "Maintain canopy ventilation and apply registered protectant fungicides if defoliation threatens ripening clusters.",
        ],
        "active_ingredients": ["Copper oxychloride", "Mancozeb", "Carbendazim (where locally registered)"],
        "prevention": [
            "Avoid overcrowding shoots; perform timely leaf thinning around the fruiting zone.",
            "Use drip irrigation instead of overhead sprinklers.",
        ],
        "safety_precautions": [
            "Observe pre-harvest intervals strictly before table or wine grape harvest.",
            "Wear protective clothing and wash hands thoroughly after handling.",
        ],
    },
    "orange|haunglongbing": {
        "crop": "Citrus (Orange)",
        "disease_name": "Huanglongbing (Citrus Greening)",
        "status": "diseased",
        "cause": "Bacterial pathogen Candidatus Liberibacter asiaticus transmitted by the Asian citrus psyllid (Diaphorina citri) or infected grafts.",
        "symptoms": [
            "Asymmetrical blotchy mottling across leaf halves (unlike uniform nutrient deficiency).",
            "Yellowing shoots ('yellow dragon') and twig dieback.",
            "Lopsided, small, bitter fruit that remains partially green at the stylar end.",
        ],
        "organic_treatment": [
            "There is NO cure once a citrus tree is systemically infected; remove confirmed infected trees promptly to protect healthy neighboring orchards.",
            "Use kaolin clay or neem/horticultural oil sprays to help deter psyllid vectors on healthy trees.",
        ],
        "recommended_treatment": [
            "Confirm diagnosis with your local agriculture department/plant clinic before tree removal.",
            "Coordinate area-wide Asian citrus psyllid vector management and strict nursery hygiene.",
        ],
        "active_ingredients": ["Imidacloprid (soil/foliar vector control where permitted)", "Horticultural mineral oil"],
        "prevention": [
            "Plant ONLY certified disease-free nursery saplings grown in insect-proof screenhouses.",
            "Inspect young flush regularly for psyllid nymphs and eggs.",
            "Never move uncertified citrus budwood or cuttings across regions.",
        ],
        "safety_precautions": [
            "Protect honeybees and pollinators: never apply systemic or foliar insecticides during citrus bloom.",
            "Report suspected Huanglongbing cases to local agricultural authorities immediately.",
        ],
    },
    "peach|bacterial_spot": {
        "crop": "Peach",
        "disease_name": "Bacterial Spot",
        "status": "diseased",
        "cause": "Bacterium Xanthomonas arboricola pv. pruni spread by wind-driven rain and splashing irrigation.",
        "symptoms": [
            "Small water-soaked angular spots on leaves turning purple-brown and dropping out to leave 'shot-holes'.",
            "Severe infection causes yellowing and heavy mid-season defoliation.",
            "Sunken, cracked dark lesions on developing peach fruits.",
        ],
        "organic_treatment": [
            "Apply low-rate copper sprays during dormancy and early bud swell where permitted.",
            "Avoid wind-exposed sites or establish windbreaks to reduce sand/rain abrasion that aids bacterial entry.",
        ],
        "recommended_treatment": [
            "Manage with preventive dormant/early-season bactericides and resistant varieties; chemical control is less effective once lesions are widespread.",
        ],
        "active_ingredients": ["Copper hydroxide", "Copper oxychloride", "Oxytetracycline (strictly where locally regulated)"],
        "prevention": [
            "Plant bacterial spot-resistant peach cultivars.",
            "Maintain balanced nitrogen (excess nitrogen creates soft, vulnerable foliage).",
            "Avoid overhead sprinkler irrigation.",
        ],
        "safety_precautions": [
            "High copper rates on active peach leaves can cause severe leaf burn and drop—always follow crop-specific label limits.",
            "Wear full PPE during mixing and spraying.",
        ],
    },
    "pepper|bacterial_spot": {
        "crop": "Bell Pepper",
        "disease_name": "Bacterial Leaf Spot",
        "status": "diseased",
        "cause": "Xanthomonas bacteria surviving on infected seeds, crop debris, and solanaceous weeds; spread rapidly by rain splash and handling.",
        "symptoms": [
            "Small, water-soaked circular or angular spots on leaves turning dark brown/black with yellow halos.",
            "Leaves turn yellow and drop prematurely, exposing fruits to sunscald.",
            "Raised, rough, scab-like spots on pepper fruits.",
        ],
        "organic_treatment": [
            "Remove and destroy severely infected seedlings or lower leaves immediately (do not compost).",
            "Apply approved copper soap or Bacillus-based bio-bactericide early at first symptom.",
        ],
        "recommended_treatment": [
            "Combine fixed copper + mancozeb (where registered) as preventive sprays during warm rainy periods, alongside strict sanitation.",
        ],
        "active_ingredients": ["Copper hydroxide", "Mancozeb (tank-mix partner where approved)", "Bacillus subtilis"],
        "prevention": [
            "Use certified disease-free or hot-water treated pepper seeds.",
            "Rotate peppers/tomatoes away from the same plot for 2–3 years.",
            "Never work in pepper fields when foliage is wet with dew or rain.",
        ],
        "safety_precautions": [
            "Wash hands and tools after touching infected plants before touching healthy beds.",
            "Wear gloves and goggles when spraying copper formulations.",
        ],
    },
    "potato|early_blight": {
        "crop": "Potato",
        "disease_name": "Early Blight",
        "status": "diseased",
        "cause": "Fungal pathogen Alternaria solani favored by warm temperatures, alternating wet/dry cycles, and plant nutrient stress.",
        "symptoms": [
            "Dark brown circular lesions with concentric 'target-board' rings on older lower leaves.",
            "Yellowing halo surrounding lesions; leaves wither and die upward.",
            "Dark, sunken dry rot lesions on tubers if harvest occurs during wet conditions.",
        ],
        "organic_treatment": [
            "Remove heavily affected lower leaves to slow spore buildup.",
            "Apply Trichoderma viride or Bacillus subtilis bio-fungicides or approved copper protectants early.",
            "Mulch soil to prevent soil-borne spores splashing onto lower leaves.",
        ],
        "recommended_treatment": [
            "Maintain adequate nitrogen and potassium fertility to reduce plant stress.",
            "Apply targeted protectant or systemic fungicides at early symptom onset during tuber bulking.",
        ],
        "active_ingredients": ["Mancozeb", "Chlorothalonil", "Azoxystrobin", "Copper oxychloride"],
        "prevention": [
            "Rotate potatoes with non-solanaceous crops (maize, legumes, millets) for 3 years.",
            "Use certified healthy seed tubers and avoid overhead irrigation in the evening.",
        ],
        "safety_precautions": [
            "Observe pre-harvest intervals (PHI) before vine killing or harvesting tubers.",
            "Wear gloves, mask, and protective eyewear during spraying.",
        ],
    },
    "potato|late_blight": {
        "crop": "Potato",
        "disease_name": "Late Blight",
        "status": "diseased",
        "cause": "Aggressive oomycete pathogen Phytophthora infestans thriving in cool, wet, foggy, or high-humidity weather.",
        "symptoms": [
            "Large, irregular water-soaked dark green to purplish-black lesions on leaves and stems.",
            "White cottony mold ring visible on the underside of leaves during humid mornings.",
            "Rapid collapse of foliage within days accompanied by a characteristic rotting odor.",
        ],
        "organic_treatment": [
            "Immediately pull and bag/destroy isolated infected plants so spores do not sweep across the field.",
            "Apply approved copper-based protectants ahead of forecasted cool wet weather.",
        ],
        "recommended_treatment": [
            "Late blight spreads extremely fast; start preventive fungicide schedules before rain events when local advisories warn of blight risk.",
            "Alternate anti-oomycete active ingredients to avoid resistance.",
        ],
        "active_ingredients": ["Copper hydroxide", "Mancozeb", "Cymoxanil", "Metalaxyl-M (where resistance is absent)"],
        "prevention": [
            "Plant certified blight-free seed tubers and destroy volunteer potato/tomato plants and cull piles.",
            "Hill soil well over tubers to protect them from spores washing down from foliage.",
            "Allow vines to die down 10–14 days before harvest.",
        ],
        "safety_precautions": [
            "Do not dump blighted potatoes near fields or water sources.",
            "Use full protective equipment and follow strict label dosages and intervals.",
        ],
    },
    "squash|powdery_mildew": {
        "crop": "Squash",
        "disease_name": "Powdery Mildew",
        "status": "diseased",
        "cause": "Fungal pathogens (Podosphaera xanthii / Erysiphe cichoracearum) spreading easily via wind in warm dry days with humid nights.",
        "symptoms": [
            "White talcum-like powdery patches on both upper and lower leaf surfaces and stems.",
            "Infected leaves turn yellow, then brown and papery.",
            "Premature vine decline leading to sunburned, smaller squash fruit.",
        ],
        "organic_treatment": [
            "Spray neem oil, potassium bicarbonate, or wettable sulfur thoroughly on both sides of leaves.",
            "Prune heavily shaded, older senescing leaves near the base.",
        ],
        "recommended_treatment": [
            "Begin treatment as soon as the first white spot appears on lower shaded leaves; rotate modes of action.",
        ],
        "active_ingredients": ["Sulfur", "Potassium bicarbonate", "Azoxystrobin", "Myclobutanil"],
        "prevention": [
            "Select powdery mildew-resistant squash varieties.",
            "Space plants generously for sunlight and wind flow.",
        ],
        "safety_precautions": [
            "Avoid spraying oils or sulfur in midday heat (>30°C) to prevent cucurbit leaf scorch.",
            "Spray late evening after squash flowers close so bees are not harmed.",
        ],
    },
    "strawberry|leaf_scorch": {
        "crop": "Strawberry",
        "disease_name": "Leaf Scorch",
        "status": "diseased",
        "cause": "Fungal pathogen Diplocarpon earlianum spreading via rain splash and runners in warm, humid conditions.",
        "symptoms": [
            "Numerous small, irregular dark purple blotches on upper leaf surfaces.",
            "Spots merge until leaves take on a reddish-brown 'scorched' appearance and dry up.",
            "Lesions can also appear on leaf petioles and fruit caps.",
        ],
        "organic_treatment": [
            "Remove old infected leaves after renovation/harvest and keep beds weed-free.",
            "Apply straw mulch to prevent rain splash from soil onto leaves.",
        ],
        "recommended_treatment": [
            "Use drip irrigation and apply registered protectant fungicides during active spring flush if disease pressure is high.",
        ],
        "active_ingredients": ["Captan", "Copper hydroxide", "Myclobutanil"],
        "prevention": [
            "Plant resistant strawberry cultivars and certified disease-free runners.",
            "Maintain wide row spacing and renovate beds cleanly after harvest.",
        ],
        "safety_precautions": [
            "Observe pre-harvest intervals carefully on continuous-fruiting strawberries.",
            "Wear protective gloves and wash fruit well before consumption.",
        ],
    },
    "tomato|bacterial_spot": {
        "crop": "Tomato",
        "disease_name": "Bacterial Spot",
        "status": "diseased",
        "cause": "Xanthomonas species transmitted via contaminated seed, transplants, and splashing rain/irrigation.",
        "symptoms": [
            "Small dark brown-black water-soaked spots on leaves, sometimes with thin yellow halos.",
            "Spots may coalesce into ragged dead patches, causing leaf drop.",
            "Raised dark scabby spots on green and ripening tomatoes.",
        ],
        "organic_treatment": [
            "Remove infected lower leaves early and avoid handling wet plants.",
            "Apply approved copper soap or Bacillus subtilis preventive sprays.",
        ],
        "recommended_treatment": [
            "Fixed copper combined with mancozeb (where registered) applied preventively during rainy weather helps slow spread.",
        ],
        "active_ingredients": ["Copper hydroxide", "Mancozeb", "Bacillus subtilis"],
        "prevention": [
            "Use certified disease-free seeds or warm-water seed treatment.",
            "Stake and prune tomatoes for good airflow; use drip irrigation with mulch.",
            "Rotate out of tomato/pepper/potato for 3 years.",
        ],
        "safety_precautions": [
            "Do not exceed seasonal copper limits to avoid soil accumulation and leaf burn.",
            "Wear PPE during mixing and spraying.",
        ],
    },
    "tomato|early_blight": {
        "crop": "Tomato",
        "disease_name": "Early Blight",
        "status": "diseased",
        "cause": "Fungal pathogen Alternaria solani surviving in soil debris and favored by warm humid weather.",
        "symptoms": [
            "Dark brown spots with concentric rings ('bull's-eye' pattern) starting on older bottom leaves.",
            "Yellowing around spots leading to lower leaf drop.",
            "Dark sunken lesions at the stem end of fruits or on stems.",
        ],
        "organic_treatment": [
            "Prune off bottom infected leaves (up to the first flower cluster) and dispose of them safely.",
            "Mulch the soil surface and spray neem oil, Bacillus subtilis, or copper-based organic protectants.",
        ],
        "recommended_treatment": [
            "Maintain good nutrition (especially potassium) and apply targeted protectant fungicides when wet conditions persist.",
        ],
        "active_ingredients": ["Mancozeb", "Chlorothalonil", "Azoxystrobin", "Copper oxychloride"],
        "prevention": [
            "Stake plants and prune suckers for airflow.",
            "Water at the base using drip lines instead of wetting leaves.",
            "Practice 3-year crop rotation.",
        ],
        "safety_precautions": [
            "Respect pre-harvest intervals before picking tomatoes.",
            "Wear mask, gloves, and eye protection when spraying.",
        ],
    },
    "tomato|late_blight": {
        "crop": "Tomato",
        "disease_name": "Late Blight",
        "status": "diseased",
        "cause": "Oomycete Phytophthora infestans spreading rapidly via windborne spores during cool, wet, overcast weather.",
        "symptoms": [
            "Large greasy dark green-to-black water-soaked blotches on leaves and stems.",
            "Pale white fuzzy spore growth on leaf undersides in damp weather.",
            "Firm, dark, greasy brown patches on green and ripe tomato fruits.",
        ],
        "organic_treatment": [
            "Remove and bag infected plants immediately at first sighting to protect the rest of the crop.",
            "Apply preventive copper sprays before rain or fog events.",
        ],
        "recommended_treatment": [
            "Urgent action is needed in cool wet weather; follow local extension advisories for anti-oomycete protectant/systemic rotations.",
        ],
        "active_ingredients": ["Copper hydroxide", "Mancozeb", "Cymoxanil", "Azoxystrobin"],
        "prevention": [
            "Choose late-blight-tolerant tomato hybrids.",
            "Avoid planting tomatoes next to potatoes.",
            "Ensure wide plant spacing and morning drip irrigation.",
        ],
        "safety_precautions": [
            "Dispose of blighted vines in sealed bags or deep burial—never compost.",
            "Follow strict PPE and pre-harvest safety intervals.",
        ],
    },
    "tomato|leaf_mold": {
        "crop": "Tomato",
        "disease_name": "Leaf Mold",
        "status": "diseased",
        "cause": "Fungal pathogen Passalora fulva (Fulvia fulva), especially common in greenhouses/polyhouses with >85% humidity.",
        "symptoms": [
            "Pale green or bright yellow blotches on upper leaf surfaces.",
            "Olive-green to velvety purple-gray mold patches directly underneath those spots.",
            "Leaves curl, wither, and drop prematurely.",
        ],
        "organic_treatment": [
            "Reduce humidity immediately by venting greenhouses, spacing plants, and pruning lower foliage.",
            "Use approved copper or biological Bacillus subtilis sprays preventively.",
        ],
        "recommended_treatment": [
            "Environmental humidity control (<80% RH) is the most effective measure; pair with registered fungicides only if needed.",
        ],
        "active_ingredients": ["Copper oxychloride", "Chlorothalonil", "Azoxystrobin"],
        "prevention": [
            "Grow leaf-mold-resistant tomato cultivars.",
            "Avoid late-day watering inside polyhouses; maintain air movement with fans/vents.",
        ],
        "safety_precautions": [
            "Ensure greenhouse ventilation before and after spraying; observe re-entry intervals.",
            "Wear respiratory protection when spraying in enclosed structures.",
        ],
    },
    "tomato|septoria_leaf_spot": {
        "crop": "Tomato",
        "disease_name": "Septoria Leaf Spot",
        "status": "diseased",
        "cause": "Fungal pathogen Septoria lycopersici splashed from soil onto lower leaves during rain or overhead watering.",
        "symptoms": [
            "Numerous small circular spots (2–3 mm) with dark brown edges and tan/gray centers.",
            "Tiny black pinpoint fruiting bodies visible in spot centers under close look.",
            "Bottom leaves turn yellow and drop rapidly upward along the stem.",
        ],
        "organic_treatment": [
            "Remove diseased lower leaves cleanly and apply thick organic mulch (straw/dried leaves) over bare soil.",
            "Apply copper-based or Bacillus bio-fungicide sprays at early onset.",
        ],
        "recommended_treatment": [
            "Combine mulching, staking, and preventive protectant sprays during humid periods to protect upper canopy foliage.",
        ],
        "active_ingredients": ["Mancozeb", "Chlorothalonil", "Copper hydroxide"],
        "prevention": [
            "Remove weeds such as nightshade/horsenettle that harbor the fungus.",
            "Clean stakes and cages before reusing across seasons.",
            "Rotate out of tomatoes for at least 2–3 years.",
        ],
        "safety_precautions": [
            "Sanitize pruning shears and hands after removing infected leaves.",
            "Follow product label waiting periods before harvest.",
        ],
    },
    "tomato|spider_mites": {
        "crop": "Tomato",
        "disease_name": "Two-Spotted Spider Mite Infestation",
        "status": "diseased",
        "cause": "Sap-sucking arachnid pest Tetranychus urticae multiplying rapidly during hot, dry, dusty weather.",
        "symptoms": [
            "Fine yellow/white stippling (pinpoint dots) across upper leaf surfaces.",
            "Bronzing or silvery dull appearance of leaves and curling.",
            "Fine silken webbing under leaves and around shoot tips in heavy infestations.",
        ],
        "organic_treatment": [
            "Spray strong water jets on leaf undersides to dislodge mites and dust.",
            "Apply neem oil, insecticidal soap, or wettable sulfur thoroughly to leaf undersides.",
            "Conserve or release predatory mites (Phytoseiulus persimilis) where available.",
        ],
        "recommended_treatment": [
            "Avoid broad-spectrum pyrethroid insecticides, which kill mite predators and worsen outbreaks; use targeted miticides only if needed.",
        ],
        "active_ingredients": ["Abamectin", "Spiromesifen", "Sulfur", "Neem oil (azadirachtin)"],
        "prevention": [
            "Keep plants well-irrigated during dry spells and control field dust along borders.",
            "Inspect leaf undersides weekly with a hand lens during hot weather.",
        ],
        "safety_precautions": [
            "Do not mix sulfur with horticultural/neem oils within 14 days.",
            "Wear protective gear and avoid spraying during peak heat.",
        ],
    },
    "tomato|target_spot": {
        "crop": "Tomato",
        "disease_name": "Target Spot",
        "status": "diseased",
        "cause": "Fungal pathogen Corynespora cassiicola thriving in warm, humid climates with dense foliage.",
        "symptoms": [
            "Small pinpoint water-soaked spots expanding into circular brown lesions with subtle concentric rings.",
            "Lesions often crack in the center and cause rapid leaf yellowing.",
            "Small sunken brown spots on tomato fruit.",
        ],
        "organic_treatment": [
            "Improve airflow by pruning suckers and lower leaves; remove infected plant debris.",
            "Apply copper-based protectants or Bacillus subtilis early.",
        ],
        "recommended_treatment": [
            "Use preventive broad-spectrum protectant fungicides alternating with targeted chemistry under severe humid pressure.",
        ],
        "active_ingredients": ["Azoxystrobin", "Chlorothalonil", "Mancozeb"],
        "prevention": [
            "Avoid excessive nitrogen fertilizer that creates overly dense canopies.",
            "Use drip irrigation and maintain field sanitation.",
        ],
        "safety_precautions": [
            "Rotate fungicide groups to avoid resistance.",
            "Follow PPE and pre-harvest interval guidelines on labels.",
        ],
    },
    "tomato|yellow_leaf_curl_virus": {
        "crop": "Tomato",
        "disease_name": "Tomato Yellow Leaf Curl Virus (TYLCV)",
        "status": "diseased",
        "cause": "Begomovirus transmitted exclusively by whiteflies (Bemisia tabaci), not by seed or casual contact.",
        "symptoms": [
            "Upward cupping and curling of young leaves with bright yellow edges.",
            "Leaves become smaller, thick, and leathery.",
            "Severe stunting of plants and flower drop, sharply reducing fruit set.",
        ],
        "organic_treatment": [
            "No spray can cure a virus-infected plant; rogue (uproot and bury/bag) early-infected plants to stop whiteflies spreading it further.",
            "Use yellow sticky traps and neem oil / insecticidal soap sprays to suppress whitefly populations.",
        ],
        "recommended_treatment": [
            "Focus on whitefly vector management in nurseries and early vegetative stages, alongside resistant varieties.",
        ],
        "active_ingredients": ["Neem oil (azadirachtin)", "Imidacloprid / Thiamethoxam (early vector control only where permitted)"],
        "prevention": [
            "Plant TYLCV-resistant/tolerant tomato varieties.",
            "Raise seedlings inside 40–50 mesh insect-proof net houses.",
            "Control weed hosts and avoid planting new tomatoes next to old infested fields.",
        ],
        "safety_precautions": [
            "Avoid neonicotinoid sprays once flowering starts to protect pollinators.",
            "Follow all local regulatory restrictions and label instructions.",
        ],
    },
    "tomato|mosaic_virus": {
        "crop": "Tomato",
        "disease_name": "Tomato Mosaic Virus (ToMV)",
        "status": "diseased",
        "cause": "Highly stable Tobamovirus spread mechanically via hands, tools, clothing, infected seed, and tobacco products.",
        "symptoms": [
            "Light and dark green mottled ('mosaic') pattern on young leaves.",
            "Distorted, narrow, or 'fern-like' leaf tips.",
            "Stunted growth and uneven fruit ripening or internal browning.",
        ],
        "organic_treatment": [
            "There is NO chemical cure for viral infections; promptly remove infected plants from the field.",
            "Wash hands thoroughly with soap and water (or milk solution) and disinfect tools between plants.",
        ],
        "recommended_treatment": [
            "Strict hygiene, rogueing infected plants early, and replacing with virus-resistant varieties.",
        ],
        "active_ingredients": ["No chemical virucide exists (sanitation & resistant varieties only)"],
        "prevention": [
            "Use certified virus-free seeds and resistant tomato hybrids.",
            "Do not use tobacco products before handling tomato seedlings.",
            "Rotate crops and clear all solanaceous crop residues.",
        ],
        "safety_precautions": [
            "Disinfect knives, stakes, and trays with 10% trisodium phosphate or approved sanitizer before reuse.",
        ],
    },
}

# Friendly crop display names for healthy classes
CROP_DISPLAY_NAMES = {
    "apple": "Apple",
    "blueberry": "Blueberry",
    "cherry": "Cherry",
    "corn": "Corn (Maize)",
    "grape": "Grape",
    "orange": "Citrus (Orange)",
    "peach": "Peach",
    "pepper": "Bell Pepper",
    "potato": "Potato",
    "raspberry": "Raspberry",
    "soybean": "Soybean",
    "squash": "Squash",
    "strawberry": "Strawberry",
    "tomato": "Tomato",
}


def _normalize(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", text.lower()).strip("_")


def parse_raw_label(raw_label: str) -> Tuple[str, str, bool]:
    """
    Parses raw Hugging Face PlantVillage labels like:
    - 'Tomato___Early_blight'
    - 'Tomato with Early Blight'
    - 'Healthy Potato' / 'Potato___healthy'
    - 'Cherry (including sour) with Powdery Mildew'
    Returns (crop_key, disease_key, is_healthy)
    """
    cleaned = raw_label.strip()
    lower = cleaned.lower()

    if "___" in cleaned:
        crop_part, disease_part = cleaned.split("___", 1)
    elif " with " in lower:
        idx = lower.index(" with ")
        crop_part = cleaned[:idx]
        disease_part = cleaned[idx + 6 :]
    elif lower.startswith("healthy "):
        crop_part = cleaned[8:]
        disease_part = "healthy"
    else:
        crop_part = cleaned
        disease_part = ""

    crop_norm = _normalize(crop_part)
    disease_norm = _normalize(disease_part) if disease_part else _normalize(cleaned)
    full_norm = _normalize(cleaned)

    # Map variations of crop names to canonical crop keys
    crop_key = "unknown"
    for candidate in CROP_DISPLAY_NAMES:
        if candidate in crop_norm:
            crop_key = candidate
            break
    if crop_key == "unknown":
        if "maize" in crop_norm:
            crop_key = "corn"
        elif "bell" in crop_norm:
            crop_key = "pepper"

    is_healthy = "healthy" in full_norm

    # Map variations of disease names to canonical disease keys
    disease_key = disease_norm
    if "cercospora" in full_norm or "gray_leaf" in full_norm:
        disease_key = "cercospora_leaf_spot"
    elif "common_rust" in full_norm:
        disease_key = "common_rust"
    elif "northern" in full_norm:
        disease_key = "northern_leaf_blight"
    elif "esca" in full_norm or "black_measles" in full_norm:
        disease_key = "esca"
    elif "leaf_blight" in full_norm or "isariopsis" in full_norm:
        disease_key = "leaf_blight"
    elif "haunglongbing" in full_norm or "huanglongbing" in full_norm or "citrus_greening" in full_norm:
        disease_key = "haunglongbing"
    elif "spider_mite" in full_norm or "two_spotted" in full_norm:
        disease_key = "spider_mites"
    elif "yellow_leaf_curl" in full_norm:
        disease_key = "yellow_leaf_curl_virus"
    elif "mosaic_virus" in full_norm:
        disease_key = "mosaic_virus"
    elif "septoria" in full_norm:
        disease_key = "septoria_leaf_spot"
    elif "target_spot" in full_norm:
        disease_key = "target_spot"
    elif "leaf_mold" in full_norm:
        disease_key = "leaf_mold"
    elif "early_blight" in full_norm:
        disease_key = "early_blight"
    elif "late_blight" in full_norm:
        disease_key = "late_blight"
    elif "bacterial_spot" in full_norm:
        disease_key = "bacterial_spot"
    elif "apple_scab" in full_norm:
        disease_key = "apple_scab"
    elif "black_rot" in full_norm:
        disease_key = "black_rot"
    elif "cedar_apple" in full_norm:
        disease_key = "cedar_apple_rust"
    elif "powdery_mildew" in full_norm:
        disease_key = "powdery_mildew"
    elif "leaf_scorch" in full_norm:
        disease_key = "leaf_scorch"

    return crop_key, disease_key, is_healthy


def get_disclaimer(lang: str = "en") -> str:
    return TREATMENT_DISCLAIMER_TA if lang == "ta" else TREATMENT_DISCLAIMER


def get_disease_details(raw_label: str, lang: str = "en") -> Dict[str, Any]:
    crop_key, disease_key, is_healthy = parse_raw_label(raw_label)
    if lang == "ta":
        crop_display = CROP_DISPLAY_NAMES_TA.get(
            crop_key,
            CROP_DISPLAY_NAMES.get(crop_key, raw_label.split("___")[0].replace("_", " ").title()),
        )
    else:
        crop_display = CROP_DISPLAY_NAMES.get(
            crop_key, raw_label.split("___")[0].replace("_", " ").title()
        )

    if is_healthy:
        if lang == "ta":
            return {
                "id": f"{crop_key}|healthy",
                "crop": crop_display,
                "status": "healthy",
                "active_ingredients": [],
                **HEALTHY_TA,
                "disclaimer": TREATMENT_DISCLAIMER_TA,
            }
        return {
            "id": f"{crop_key}|healthy",
            "crop": crop_display,
            "disease_name": "Healthy Leaf",
            "status": "healthy",
            "cause": "No pathogen symptoms detected on the submitted leaf image.",
            "symptoms": [
                "Uniform natural green leaf coloration without necrotic spots, mold, or curling.",
                "Normal leaf turgor and intact tissue structure.",
            ],
            "organic_treatment": [
                "No disease treatment needed. Continue balanced compost/organic nutrition and regular scouting.",
            ],
            "recommended_treatment": [
                "Maintain routine preventive monitoring weekly, especially after rain or humidity spikes.",
            ],
            "active_ingredients": [],
            "prevention": [
                "Keep proper plant spacing and drip/root-zone irrigation.",
                "Rotate crops seasonally and sanitize tools to preserve plant vigor.",
            ],
            "safety_precautions": [
                "Avoid unnecessary preventive chemical sprays on healthy crops to protect beneficial insects.",
            ],
            "disclaimer": TREATMENT_DISCLAIMER,
        }

    lookup_key = f"{crop_key}|{disease_key}"
    entry = DISEASE_DATABASE.get(lookup_key)
    if entry:
        base = {
            "id": lookup_key,
            **entry,
            "disclaimer": TREATMENT_DISCLAIMER,
        }
        if lang == "ta" and lookup_key in DISEASE_TRANSLATIONS_TA:
            return {
                **base,
                **DISEASE_TRANSLATIONS_TA[lookup_key],
                "disclaimer": TREATMENT_DISCLAIMER_TA,
            }
        return base

    # Honest fallback if a custom model outputs an unmapped label
    pretty_disease = disease_key.replace("_", " ").title() if disease_key else raw_label
    return {
        "id": lookup_key,
        "crop": crop_display,
        "disease_name": pretty_disease,
        "status": "diseased",
        "cause": "Detailed pathogen metadata is not yet mapped for this specific model class.",
        "symptoms": ["Visual stress or lesion patterns detected by the vision model."],
        "organic_treatment": [
            "Isolate severely affected leaves and improve canopy airflow.",
            "Consult a local agricultural extension clinic with a physical leaf sample for confirmation.",
        ],
        "recommended_treatment": [
            "Verify exact pathogen identity before applying targeted agricultural inputs.",
        ],
        "active_ingredients": [],
        "prevention": [
            "Use disease-free seeds, crop rotation, and proper field drainage.",
        ],
        "safety_precautions": [
            "Do not apply unverified chemicals without expert confirmation.",
        ],
        "disclaimer": get_disclaimer(lang),
    }


def list_all_diseases(lang: str = "en") -> List[Dict[str, Any]]:
    items = []
    for key, data in DISEASE_DATABASE.items():
        base = {"id": key, **data, "disclaimer": TREATMENT_DISCLAIMER}
        if lang == "ta" and key in DISEASE_TRANSLATIONS_TA:
            base = {
                **base,
                **DISEASE_TRANSLATIONS_TA[key],
                "disclaimer": TREATMENT_DISCLAIMER_TA,
            }
        items.append(base)
    items.sort(key=lambda x: (x["crop"], x["disease_name"]))
    return items
