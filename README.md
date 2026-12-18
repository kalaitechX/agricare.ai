# AgriCare AI – Smart Farming Assistant

A modern, responsive AI-powered agriculture web application built with **React + Vite + Tailwind CSS** on the frontend and **Python FastAPI + PyTorch/Transformers + SQLite** on the backend.

---

## Features Implemented

1. **Dashboard**: Welcome banner, live SQLite scan statistics (total, healthy, diseased, healthy rate), recent detection history, Quick Leaf Scan CTA, daily bilingual Agriculture Tips, and live location-based Weather & Farming Advisory (Open-Meteo, or OpenWeatherMap when `OPENWEATHER_API_KEY` is set).
2. **AI Plant Disease Detection**: Leaf image upload (drag-and-drop or file picker) and live device camera capture, real neural network inference using Hugging Face pretrained MobileNetV2 (`linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification`, 38 PlantVillage classes across 14 crops), confidence score, low-confidence (<65%) alternative possibilities, symptoms/causes, treatments, supported classes list, and honest unavailable-model handling (never fakes predictions).
3. **Disease & Treatment Reference**: Searchable, crop-filterable library of supported diseases with symptoms, organic treatments, IPM recommendations, verified active ingredients, prevention steps, safety precautions, and mandatory expert verification disclaimer.
4. **Nearby Agriculture Shops**: Browser geolocation + manual town/district search powered by OpenStreetMap Nominatim & Overpass API, showing shop category, distance (km), address (when listed), Google Maps directions link, and Google Maps search fallback.
5. **Agriculture Knowledge Hub**: 12 essential categories (Rice, Banana, Tomato, Coconut, Sugarcane, Vegetables, Soil Management, Organic Farming, Irrigation, Fertilizer Management, Pest Management, Disease Prevention) with search, category filters, imagery, practical steps, and tips.
6. **Farmer Tools**: Fertilizer Calculator (Urea/DAP/MOP estimates), Crop Water Requirement Guide, Seasonal Crop Calendar, Farming Expense & Profit Calculator, and Soil Health Tips.
7. **Scan History**: Persistent SQLite storage with uploaded leaf thumbnails, dates, results, full report viewer modal, individual deletion, and Clear All.
8. **Bilingual Interface**: Instant English and Tamil (`தமிழ்`) language switching.

---

## Prerequisites

- **Python 3.10+** (tested on Python 3.11)
- **Node.js 18+** and **npm**

---

## Exact Commands to Install & Run

### 1. Backend (FastAPI + AI Model)

```powershell
cd c:\Users\kalaiyarasan\agricare-ai\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

> **Note:** On first startup, the backend downloads the pretrained MobileNetV2 PlantVillage weights (~14 MB) from Hugging Face Hub and caches them locally.
>
> Optional environment variables:
> - `AGRICARE_MODEL_ID` — Override Hugging Face model ID (default: `linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification`)
> - `OPENWEATHER_API_KEY` — Optional OpenWeatherMap API key (falls back to free Open-Meteo when unset)

### 2. Frontend (React + Vite + Tailwind CSS)

Open a second terminal:

```powershell
cd c:\Users\kalaiyarasan\agricare-ai\frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser. Vite automatically proxies `/api` and `/uploads` requests to `http://127.0.0.1:8000`.

### Production Build (Frontend)

```powershell
cd c:\Users\kalaiyarasan\agricare-ai\frontend
npm run build
```

---

## Model Scope & Limitations

- The default pretrained model covers **38 PlantVillage classes across 14 crops**: Apple, Blueberry, Cherry, Corn (Maize), Grape, Citrus (Orange), Peach, Bell Pepper, Potato, Raspberry, Soybean, Squash, Strawberry, and Tomato.
- Crops outside these 14 species (such as Rice, Banana, Coconut, or Sugarcane) are outside the pretrained classification head and should not be diagnosed solely with this model.
- Always confirm chemical selections and dosages with a local Agricultural Extension Officer (KVK / State Agriculture Department) and official product labels.

