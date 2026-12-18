# AgriCare AI – Smart Farming Assistant

A modern, responsive AI-powered agriculture web application & **installable PWA** built with **React + Vite + Tailwind CSS** on the frontend and **Python FastAPI + Gemini Vision / PyTorch + SQLite** on the backend.

---

## Features Implemented

1. **Dashboard**: Welcome banner, live SQLite scan statistics, recent detection history, Quick Leaf Scan CTA, daily bilingual Agriculture Tips, and live location-based Weather & Farming Advisory (Open-Meteo with automatic 7Timer fallback, or OpenWeatherMap when `OPENWEATHER_API_KEY` is set).
2. **AI Plant Disease Detection**: Leaf image upload and live camera capture, powered by **Gemini Vision (`gemini-3.5-flash-lite`)** for all crops (Rice, Banana, Coconut, Sugarcane, Vegetables, Fruits) plus local **PlantVillage MobileNetV2** (38 classes across 14 crops), confidence score, low-confidence (<65%) alternative possibilities, symptoms/causes, prominent recommended medicines/active ingredients, and honest unavailable-model handling (never fakes predictions).
3. **Disease & Treatment Reference**: Searchable, crop-filterable library of supported diseases with symptoms, organic treatments, IPM recommendations, verified active ingredients, prevention steps, safety precautions, and expert verification notice.
4. **Nearby Agriculture Shops**: Browser GPS + manual town/district search powered by OpenStreetMap (Overpass, Nominatim, and Photon fallback) with an interactive **Leaflet OpenStreetMap** map, distance (km), Google Maps directions links, and direct medicine-to-shop lookup.
5. **Agriculture Knowledge Hub**: 12 essential categories (Rice, Banana, Tomato, Coconut, Sugarcane, Vegetables, Soil Management, Organic Farming, Irrigation, Fertilizer Management, Pest Management, Disease Prevention) with search, category filters, imagery, practical steps, and tips.
6. **Farmer Tools**: Fertilizer Calculator, Crop Water Requirement Guide, Seasonal Crop Calendar, Farming Expense & Profit Calculator, and Soil Health Tips.
7. **Scan History**: Persistent SQLite storage with uploaded leaf thumbnails, dates, results, full report viewer modal, individual deletion, and Clear All.
8. **Bilingual & Installable PWA**: Instant English / Tamil (`தமிழ்`) switching, mobile bottom navigation bar, offline app shell caching (`sw.js`), and "Install App" prompt for Android, iOS, and Desktop.

---

## Run Locally

### Option A: One-Command Launch (Windows PowerShell)

```powershell
cd c:\Users\kalaiyarasan\agricare-ai
.\start_app.ps1
```

### Option B: Manual Setup

**1. Backend (FastAPI + AI)**

```powershell
cd c:\Users\kalaiyarasan\agricare-ai\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
# Add your GEMINI_API_KEY inside .env
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

**2. Frontend (React + Vite)**

```powershell
cd c:\Users\kalaiyarasan\agricare-ai\frontend
npm install
npm run dev
```

Open **http://localhost:5173** (or **http://127.0.0.1:8000** after running `npm run build`).

---

## Deploy Live Online (HTTPS PWA on Render)

Deploying over HTTPS lets farmers open the link on Android/iOS phones and install **AgriCare AI** as a mobile app.

1. Go to **https://dashboard.render.com/** and sign in with your GitHub account.
2. Click **New + → Blueprint** (or **Web Service**) and select **`kalaitechX/agricare.ai`**.
3. Render automatically reads [render.yaml](render.yaml) and [Dockerfile](Dockerfile) (`ENABLE_LOCAL_MODEL=false` keeps RAM low using `requirements-cloud.txt`).
4. When prompted for **`GEMINI_API_KEY`**, paste your Google AI Studio API key (`https://aistudio.google.com/apikey`).
5. Click **Apply / Create Web Service**. Once live, open your `https://agricare-ai.onrender.com` URL on your phone or desktop and tap **Install App**.

### Docker (Any Cloud Host)

```bash
docker build -t agricare-ai .
docker run -p 8000:8000 -e GEMINI_API_KEY=your_key_here agricare-ai
```

---

## Model Scope & Limitations

- With `GEMINI_API_KEY`, Gemini Vision analyzes all crops (Rice, Banana, Coconut, Sugarcane, Vegetables, Fruits) and rejects non-leaf photos.
- The local MobileNetV2 fallback covers **38 PlantVillage classes across 14 crops**: Apple, Blueberry, Cherry, Corn (Maize), Grape, Citrus (Orange), Peach, Bell Pepper, Potato, Raspberry, Soybean, Squash, Strawberry, and Tomato.
- Always confirm chemical selections and dosages with a local Agricultural Extension Officer (KVK / State Agriculture Department) and official product labels.
