import math
import os
from typing import Any, Dict, List, Optional, Tuple
import httpx

USER_AGENT = "AgriCareAI-SmartFarmingAssistant/1.0 (https://github.com/agricare-ai)"

# WMO Weather interpretation codes (Open-Meteo standard)
WMO_WEATHER_CODES: Dict[int, Dict[str, str]] = {
    0: {"label": "Clear sky", "advice": "Good conditions for field inspection, harvesting, and sun drying."},
    1: {"label": "Mainly clear", "advice": "Favorable weather for routine crop care and irrigation scheduling."},
    2: {"label": "Partly cloudy", "advice": "Moderate sun exposure; suitable for foliar spraying early morning or late afternoon."},
    3: {"label": "Overcast", "advice": "Lower evaporation; adjust irrigation volume downward if soil is moist."},
    45: {"label": "Fog", "advice": "High leaf wetness; monitor crops closely for fungal blights and mildew."},
    48: {"label": "Depositing rime fog", "advice": "Cold damp conditions; check tender seedlings for moisture stress."},
    51: {"label": "Light drizzle", "advice": "Avoid pesticide or foliar spraying as light rain can wash off treatments."},
    53: {"label": "Moderate drizzle", "advice": "Prolonged leaf wetness increases fungal disease risk; ensure field drainage."},
    55: {"label": "Dense drizzle", "advice": "Postpone spraying and check low-lying plots for standing water."},
    61: {"label": "Slight rain", "advice": "Skip scheduled irrigation; wait for foliage to dry before spraying."},
    63: {"label": "Moderate rain", "advice": "Clear field bunds and drainage channels to prevent waterlogging."},
    65: {"label": "Heavy rain", "advice": "High waterlogging risk; avoid fertilizer top-dressing to prevent nutrient runoff."},
    71: {"label": "Slight snow", "advice": "Protect cold-sensitive nursery beds and seedlings."},
    73: {"label": "Moderate snow", "advice": "Ensure greenhouse/polyhouse heating and structural clearance."},
    75: {"label": "Heavy snow", "advice": "Monitor protected cultivation structures for snow load."},
    80: {"label": "Slight rain showers", "advice": "Pause spraying operations until dry weather window stabilizes."},
    81: {"label": "Moderate rain showers", "advice": "Avoid fertilizer application before showers to minimize leaching."},
    82: {"label": "Violent rain showers", "advice": "Inspect drainage outlets and check tall crops for lodging."},
    95: {"label": "Thunderstorm", "advice": "Suspend all open-field farm operations immediately for safety."},
    96: {"label": "Thunderstorm with slight hail", "advice": "Inspect crop canopy after storm for mechanical leaf damage."},
    99: {"label": "Thunderstorm with heavy hail", "advice": "Assess damaged stems and apply preventive wound protection if needed."},
}


def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    r = 6371.0
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (
        math.sin(dlat / 2) ** 2
        + math.cos(math.radians(lat1))
        * math.cos(math.radians(lat2))
        * math.sin(dlon / 2) ** 2
    )
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return round(r * c, 2)


async def geocode_place(query: str) -> Optional[Dict[str, Any]]:
    headers = {"User-Agent": USER_AGENT}
    # 1. Try OpenStreetMap Nominatim
    try:
        async with httpx.AsyncClient(timeout=8.0) as client:
            resp = await client.get(
                "https://nominatim.openstreetmap.org/search",
                params={"q": query, "format": "json", "limit": 1, "addressdetails": 1},
                headers=headers,
            )
            resp.raise_for_status()
            data = resp.json()
        if data:
            item = data[0]
            return {
                "lat": float(item["lat"]),
                "lon": float(item["lon"]),
                "display_name": item.get("display_name", query),
            }
    except Exception:
        pass

    # 2. Fallback to Photon (Komoot OSM) if Nominatim DNS/network fails
    try:
        async with httpx.AsyncClient(timeout=8.0) as client:
            resp = await client.get(
                "https://photon.komoot.io/api/",
                params={"q": query, "limit": 1},
                headers=headers,
            )
            resp.raise_for_status()
            pdata = resp.json()
        features = pdata.get("features") or []
        if features:
            feat = features[0]
            coords = feat["geometry"]["coordinates"]
            props = feat.get("properties") or {}
            parts = [
                props.get("name"),
                props.get("city") or props.get("county"),
                props.get("state"),
                props.get("country"),
            ]
            label = ", ".join([p for p in parts if p]) or query
            return {
                "lat": float(coords[1]),
                "lon": float(coords[0]),
                "display_name": label,
            }
    except Exception:
        pass

    return None


async def reverse_geocode(lat: float, lon: float) -> Optional[str]:
    url = "https://nominatim.openstreetmap.org/reverse"
    params = {"lat": lat, "lon": lon, "format": "json", "zoom": 10}
    headers = {"User-Agent": USER_AGENT}
    try:
        async with httpx.AsyncClient(timeout=8.0) as client:
            resp = await client.get(url, params=params, headers=headers)
            resp.raise_for_status()
            data = resp.json()
        addr = data.get("address", {})
        parts = [
            addr.get("city") or addr.get("town") or addr.get("village") or addr.get("county"),
            addr.get("state"),
            addr.get("country"),
        ]
        label = ", ".join([p for p in parts if p])
        return label or data.get("display_name")
    except Exception:
        return None


async def fetch_weather(
    lat: Optional[float] = None,
    lon: Optional[float] = None,
    location_query: Optional[str] = None,
) -> Dict[str, Any]:
    resolved_name = None
    if location_query and (lat is None or lon is None):
        geo = await geocode_place(location_query)
        if not geo:
            return {
                "available": False,
                "error": f"Could not find location '{location_query}'. Please try a nearby city or district name.",
            }
        lat, lon = geo["lat"], geo["lon"]
        resolved_name = geo["display_name"]

    if lat is None or lon is None:
        return {
            "available": False,
            "error": "Location coordinates or a city name are required to fetch live weather.",
        }

    if not resolved_name:
        resolved_name = await reverse_geocode(lat, lon) or f"{lat:.3f}, {lon:.3f}"

    owm_key = os.getenv("OPENWEATHER_API_KEY", "").strip()
    if owm_key:
        try:
            async with httpx.AsyncClient(timeout=12.0) as client:
                r = await client.get(
                    "https://api.openweathermap.org/data/2.5/weather",
                    params={"lat": lat, "lon": lon, "appid": owm_key, "units": "metric"},
                )
                r.raise_for_status()
                d = r.json()
            condition = d["weather"][0]["description"].title() if d.get("weather") else "Clear"
            humidity = d["main"].get("humidity")
            temp = d["main"].get("temp")
            wind_kmh = round(float(d.get("wind", {}).get("speed", 0)) * 3.6, 1)
            advice = _weather_farming_advice(temp, humidity, wind_kmh, condition)
            return {
                "available": True,
                "provider": "OpenWeatherMap",
                "location_name": resolved_name,
                "lat": lat,
                "lon": lon,
                "temperature_c": round(float(temp), 1) if temp is not None else None,
                "humidity_pct": humidity,
                "wind_kmh": wind_kmh,
                "precipitation_mm": d.get("rain", {}).get("1h", 0.0),
                "condition": condition,
                "farming_advice": advice,
            }
        except Exception:
            pass  # Fall back cleanly to Open-Meteo

    url = "https://api.open-meteo.com/v1/forecast"
    params = {
        "latitude": lat,
        "longitude": lon,
        "current": "temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m",
        "daily": "temperature_2m_max,temperature_2m_min,precipitation_probability_max",
        "forecast_days": 3,
        "timezone": "auto",
    }
    try:
        async with httpx.AsyncClient(timeout=6.0) as client:
            resp = await client.get(url, params=params)
            resp.raise_for_status()
            data = resp.json()

        current = data.get("current", {})
        wcode = int(current.get("weather_code", 0))
        wmo = WMO_WEATHER_CODES.get(
            wcode,
            {"label": "Variable conditions", "advice": "Check local conditions before spraying or irrigating."},
        )
        temp = current.get("temperature_2m")
        humidity = current.get("relative_humidity_2m")
        wind_kmh = current.get("wind_speed_10m")
        precip = current.get("precipitation", 0.0)

        daily_raw = data.get("daily", {})
        forecast = []
        dates = daily_raw.get("time", [])
        tmax = daily_raw.get("temperature_2m_max", [])
        tmin = daily_raw.get("temperature_2m_min", [])
        pprob = daily_raw.get("precipitation_probability_max", [])
        for i, dt in enumerate(dates):
            forecast.append(
                {
                    "date": dt,
                    "temp_max_c": tmax[i] if i < len(tmax) else None,
                    "temp_min_c": tmin[i] if i < len(tmin) else None,
                    "rain_probability_pct": pprob[i] if i < len(pprob) else None,
                }
            )

        advice = wmo["advice"]
        if humidity is not None and humidity >= 85 and wcode < 50:
            advice += " High humidity (>=85%) favors leaf spot and blight—inspect lower leaves."
        if wind_kmh is not None and wind_kmh > 18:
            advice += " Wind above 18 km/h—avoid foliar spraying to prevent drift."

        return {
            "available": True,
            "provider": "Open-Meteo",
            "location_name": resolved_name,
            "lat": lat,
            "lon": lon,
            "temperature_c": temp,
            "humidity_pct": humidity,
            "wind_kmh": wind_kmh,
            "precipitation_mm": precip,
            "condition": wmo["label"],
            "farming_advice": advice,
            "forecast": forecast,
        }
    except Exception:
        # Fallback to 7Timer civil API if Open-Meteo is unreachable on the local network
        async with httpx.AsyncClient(timeout=8.0, follow_redirects=True) as client:
            r7 = await client.get(
                "http://www.7timer.info/bin/api.pl",
                params={"lon": lon, "lat": lat, "product": "civil", "output": "json"},
            )
            r7.raise_for_status()
            d7 = r7.json()

        series = d7.get("dataseries") or []
        if not series:
            return {
                "available": False,
                "error": "Live weather data is temporarily unavailable.",
            }
        first = series[0]
        temp = first.get("temp2m")
        rh_raw = str(first.get("rh2m", "0")).replace("%", "").strip()
        humidity = int(rh_raw) if rh_raw.isdigit() else None
        wind_scale_kmh = {1: 2.0, 2: 7.0, 3: 18.0, 4: 32.0, 5: 45.0, 6: 65.0, 7: 85.0, 8: 110.0}
        wind_speed_idx = int((first.get("wind10m") or {}).get("speed", 2))
        wind_kmh = wind_scale_kmh.get(wind_speed_idx, 10.0)
        prec_type = (first.get("prec_type") or "none").lower()
        precip = float(first.get("prec_amount", 0) or 0) if prec_type != "none" else 0.0
        raw_weather = str(first.get("weather") or "clear").replace("day", "").replace("night", "")
        condition = raw_weather.replace("pcloudy", "Partly cloudy").replace("mcloudy", "Mostly cloudy").replace("cloudy", "Cloudy").replace("clear", "Clear sky").replace("lightrain", "Light rain").replace("rain", "Rain").replace("oshower", "Showers").replace("ishower", "Isolated showers").replace("ts", "Thunderstorm").title()

        return {
            "available": True,
            "provider": "7Timer",
            "location_name": resolved_name,
            "lat": lat,
            "lon": lon,
            "temperature_c": temp,
            "humidity_pct": humidity,
            "wind_kmh": wind_kmh,
            "precipitation_mm": precip,
            "condition": condition,
            "farming_advice": _weather_farming_advice(temp, humidity, wind_kmh, condition),
            "forecast": [],
        }


def _weather_farming_advice(
    temp: Optional[float],
    humidity: Optional[float],
    wind_kmh: Optional[float],
    condition: str,
) -> str:
    notes = []
    if "rain" in condition.lower() or "drizzle" in condition.lower() or "storm" in condition.lower():
        notes.append("Avoid spraying pesticides or foliar fertilizers during rain.")
    if humidity is not None and humidity >= 85:
        notes.append("High humidity increases fungal disease risk; monitor foliage closely.")
    if wind_kmh is not None and wind_kmh > 18:
        notes.append("High wind speed may cause spray drift.")
    if temp is not None and temp >= 35:
        notes.append("High heat: irrigate early morning or evening to reduce evaporation stress.")
    if not notes:
        notes.append("Generally suitable weather for field monitoring and scheduled crop care.")
    return " ".join(notes)


def _format_osm_address(tags: Dict[str, Any]) -> str:
    parts = [
        tags.get("addr:housenumber"),
        tags.get("addr:street"),
        tags.get("addr:suburb") or tags.get("addr:neighbourhood"),
        tags.get("addr:city") or tags.get("addr:town") or tags.get("addr:village"),
        tags.get("addr:state"),
        tags.get("addr:postcode"),
    ]
    joined = ", ".join([p for p in parts if p])
    if joined:
        return joined
    return tags.get("addr:full") or "Address not specified in OpenStreetMap"


def _classify_shop(tags: Dict[str, Any]) -> str:
    shop = (tags.get("shop") or "").lower()
    name = (tags.get("name") or "").lower()
    if any(k in name for k in ["fertilizer", "fertiliser", "urea", "npk"]):
        return "Fertilizer & Agri Inputs"
    if any(k in name for k in ["pesticide", "agro", "agri", "krishi", "kisan", "seed", "crop"]):
        return "Agro / Seed & Crop Store"
    if shop == "agrarian":
        return "Agricultural Supply Store"
    if shop == "farm":
        return "Farm Supply"
    if shop == "garden_centre":
        return "Nursery & Garden Inputs"
    return "Agricultural / Rural Supply"


async def _nominatim_shop_fallback(
    client: httpx.AsyncClient,
    lat: float,
    lon: float,
    radius_m: int,
) -> List[Dict[str, Any]]:
    """Bounded OpenStreetMap Nominatim fallback when Overpass workers are busy."""
    lat_delta = radius_m / 111320.0
    lon_delta = radius_m / max(1.0, (111320.0 * math.cos(math.radians(lat))))
    viewbox = f"{lon - lon_delta:.5f},{lat + lat_delta:.5f},{lon + lon_delta:.5f},{lat - lat_delta:.5f}"

    excluded_classes = {"highway", "railway", "boundary", "waterway", "natural", "place"}
    excluded_types = {
        "bus_stop", "school", "college", "university", "bank", "atm",
        "restaurant", "cafe", "hospital", "fuel", "residential",
    }

    seen_keys = set()
    shops: List[Dict[str, Any]] = []
    for term in ["fertilizer", "agro", "pesticide", "krishi", "seeds", "agricultural"]:
        try:
            resp = await client.get(
                "https://nominatim.openstreetmap.org/search",
                params={
                    "q": term,
                    "format": "json",
                    "limit": 12,
                    "addressdetails": 1,
                    "viewbox": viewbox,
                    "bounded": 1,
                },
                headers={"User-Agent": USER_AGENT},
            )
            if resp.status_code != 200 or "json" not in (resp.headers.get("content-type") or "").lower():
                continue
            items = resp.json()
        except Exception:
            continue

        for item in items:
            osm_class = (item.get("class") or "").lower()
            osm_type = (item.get("type") or "").lower()
            display = item.get("display_name") or ""
            name = (item.get("name") or display.split(",")[0]).strip()
            lower_name = name.lower()

            if osm_class in excluded_classes or osm_type in excluded_types:
                continue
            if any(
                bad in lower_name
                for bad in ["bus stop", "school", "college", "university", "bank", "hospital", "hotel", "hostel"]
            ):
                continue

            elat = float(item["lat"])
            elon = float(item["lon"])
            dist_km = haversine_km(lat, lon, elat, elon)
            if dist_km * 1000 > radius_m * 1.15:
                continue

            dedup_key = f"{lower_name}_{round(elat, 3)}_{round(elon, 3)}"
            if dedup_key in seen_keys:
                continue
            seen_keys.add(dedup_key)

            osm_id = item.get("osm_id")
            osm_elem_type = item.get("osm_type", "node")
            shops.append(
                {
                    "id": f"nom-{osm_elem_type}-{osm_id}",
                    "name": name,
                    "category": _classify_shop({"name": name, "shop": osm_type}),
                    "address": display or "Address not specified in OpenStreetMap",
                    "distance_km": dist_km,
                    "lat": elat,
                    "lon": elon,
                    "phone": None,
                    "opening_hours": None,
                    "directions_url": f"https://www.google.com/maps/dir/?api=1&destination={elat},{elon}",
                    "osm_url": f"https://www.openstreetmap.org/{osm_elem_type}/{osm_id}"
                    if osm_id
                    else f"https://www.openstreetmap.org/?mlat={elat}&mlon={elon}#map=16/{elat}/{elon}",
                }
            )

    shops.sort(key=lambda s: s["distance_km"])
    return shops[:30]


async def _photon_shop_fallback(
    client: httpx.AsyncClient,
    lat: float,
    lon: float,
    radius_m: int,
) -> List[Dict[str, Any]]:
    """Secondary fallback via Photon OSM search if Nominatim & Overpass both fail."""
    excluded_keys = {"highway", "railway", "boundary", "waterway", "natural", "place"}
    excluded_vals = {
        "bus_stop", "school", "college", "university", "bank", "atm",
        "restaurant", "cafe", "hospital", "fuel", "residential",
    }
    seen_keys = set()
    shops: List[Dict[str, Any]] = []

    for term in ["fertilizer", "agro", "pesticide", "agricultural", "krishi"]:
        try:
            resp = await client.get(
                "https://photon.komoot.io/api/",
                params={"q": term, "lat": lat, "lon": lon, "limit": 10},
                headers={"User-Agent": USER_AGENT},
            )
            if resp.status_code != 200:
                continue
            features = resp.json().get("features") or []
        except Exception:
            continue

        for feat in features:
            props = feat.get("properties") or {}
            coords = (feat.get("geometry") or {}).get("coordinates") or []
            if len(coords) < 2:
                continue
            elon, elat = float(coords[0]), float(coords[1])
            dist_km = haversine_km(lat, lon, elat, elon)
            if dist_km * 1000 > radius_m * 1.15:
                continue

            osm_key = (props.get("osm_key") or "").lower()
            osm_val = (props.get("osm_value") or "").lower()
            name = (props.get("name") or "").strip()
            if not name:
                continue
            lower_name = name.lower()
            if osm_key in excluded_keys or osm_val in excluded_vals:
                continue
            if any(
                bad in lower_name
                for bad in ["bus stop", "school", "college", "university", "bank", "hospital", "hotel", "hostel"]
            ):
                continue

            dedup_key = f"{lower_name}_{round(elat, 3)}_{round(elon, 3)}"
            if dedup_key in seen_keys:
                continue
            seen_keys.add(dedup_key)

            addr_parts = [
                props.get("street"),
                props.get("locality") or props.get("district"),
                props.get("city") or props.get("county"),
                props.get("state"),
                props.get("postcode"),
                props.get("country"),
            ]
            address = ", ".join([p for p in addr_parts if p]) or "Address not specified in OpenStreetMap"
            osm_id = props.get("osm_id")
            osm_type = {"N": "node", "W": "way", "R": "relation"}.get(props.get("osm_type"), "node")
            shops.append(
                {
                    "id": f"ph-{osm_type}-{osm_id or dedup_key}",
                    "name": name,
                    "category": _classify_shop({"name": name, "shop": osm_val}),
                    "address": address,
                    "distance_km": dist_km,
                    "lat": elat,
                    "lon": elon,
                    "phone": None,
                    "opening_hours": None,
                    "directions_url": f"https://www.google.com/maps/dir/?api=1&destination={elat},{elon}",
                    "osm_url": f"https://www.openstreetmap.org/{osm_type}/{osm_id}"
                    if osm_id
                    else f"https://www.openstreetmap.org/?mlat={elat}&mlon={elon}#map=16/{elat}/{elon}",
                }
            )

    shops.sort(key=lambda s: s["distance_km"])
    return shops[:30]


async def search_nearby_agri_shops(
    lat: Optional[float] = None,
    lon: Optional[float] = None,
    location_query: Optional[str] = None,
    radius_m: int = 10000,
) -> Dict[str, Any]:
    resolved_location = None
    if location_query:
        geo = await geocode_place(location_query)
        if not geo:
            from urllib.parse import quote_plus
            encoded = quote_plus(f"fertilizer pesticide agriculture shop {location_query}")
            return {
                "available": False,
                "location_found": False,
                "error": f"Could not resolve '{location_query}' via OpenStreetMap right now. Check internet/DNS or open Google Maps directly.",
                "google_maps_search_url": f"https://www.google.com/maps/search/{encoded}",
                "shops": [],
            }
        lat, lon = geo["lat"], geo["lon"]
        resolved_location = geo["display_name"]

    if lat is None or lon is None:
        return {
            "available": False,
            "location_found": False,
            "error": "Either browser coordinates or a manual location query is required.",
            "shops": [],
        }

    if not resolved_location:
        resolved_location = await reverse_geocode(lat, lon) or f"{lat:.4f}, {lon:.4f}"

    radius_m = max(1000, min(int(radius_m), 35000))

    overpass_query = f"""
    [out:json][timeout:12];
    (
      nwr["shop"~"agrarian|farm|garden_centre"](around:{radius_m},{lat},{lon});
      nwr["shop"]["name"~"agro|agri|fertiliz|fertilis|pesticid|krishi|kisan|seed|nursery|manure|farm",i](around:{radius_m},{lat},{lon});
    );
    out center 40;
    """

    overpass_endpoints = [
        "https://overpass-api.de/api/interpreter",
        "https://overpass.private.coffee/api/interpreter",
    ]

    data = None
    async with httpx.AsyncClient(timeout=15.0) as client:
        for endpoint in overpass_endpoints:
            try:
                resp = await client.post(
                    endpoint,
                    data={"data": overpass_query},
                    headers={"User-Agent": USER_AGENT},
                )
                ct = (resp.headers.get("content-type") or "").lower()
                if resp.status_code == 200 and "json" in ct:
                    data = resp.json()
                    break
            except Exception:
                continue

        if data is None:
            # Fall back to OpenStreetMap Nominatim or Photon bounded search when Overpass mirrors are busy
            fallback_shops = await _nominatim_shop_fallback(client, lat, lon, radius_m)
            source_name = "OpenStreetMap Nominatim"
            if not fallback_shops:
                fallback_shops = await _photon_shop_fallback(client, lat, lon, radius_m)
                source_name = "OpenStreetMap Photon"
            return {
                "available": True,
                "location_found": True,
                "source": source_name,
                "location_name": resolved_location,
                "lat": lat,
                "lon": lon,
                "radius_km": round(radius_m / 1000, 1),
                "google_maps_search_url": f"https://www.google.com/maps/search/fertilizer+pesticide+agriculture+shop/@{lat},{lon},13z",
                "shops": fallback_shops,
            }

    seen_keys = set()
    shops: List[Dict[str, Any]] = []
    for elem in data.get("elements", []):
        tags = elem.get("tags", {})
        name = tags.get("name") or tags.get("operator")
        if not name:
            if tags.get("shop") != "agrarian":
                continue
            name = "Unnamed Agricultural Supply Shop"

        lower_name = name.lower()
        amenity = (tags.get("amenity") or "").lower()
        if amenity in {"bank", "atm", "restaurant", "cafe", "school", "hospital", "fuel"}:
            continue
        if any(bad in lower_name for bad in ["bank", "hotel", "college", "school", "university"]):
            continue

        elat = elem.get("lat") or (elem.get("center") or {}).get("lat")
        elon = elem.get("lon") or (elem.get("center") or {}).get("lon")
        if elat is None or elon is None:
            continue

        dedup_key = f"{lower_name.strip()}_{round(float(elat), 3)}_{round(float(elon), 3)}"
        if dedup_key in seen_keys:
            continue
        seen_keys.add(dedup_key)

        distance_km = haversine_km(lat, lon, float(elat), float(elon))
        shops.append(
            {
                "id": f"{elem.get('type', 'node')}-{elem.get('id')}",
                "name": name,
                "category": _classify_shop(tags),
                "address": _format_osm_address(tags),
                "distance_km": distance_km,
                "lat": float(elat),
                "lon": float(elon),
                "phone": tags.get("phone") or tags.get("contact:phone"),
                "opening_hours": tags.get("opening_hours"),
                "directions_url": f"https://www.google.com/maps/dir/?api=1&destination={elat},{elon}",
                "osm_url": f"https://www.openstreetmap.org/{elem.get('type', 'node')}/{elem.get('id')}",
            }
        )

    shops.sort(key=lambda s: s["distance_km"])

    return {
        "available": True,
        "location_found": True,
        "source": "OpenStreetMap Overpass API",
        "location_name": resolved_location,
        "lat": lat,
        "lon": lon,
        "radius_km": round(radius_m / 1000, 1),
        "google_maps_search_url": f"https://www.google.com/maps/search/fertilizer+pesticide+agriculture+shop/@{lat},{lon},13z",
        "shops": shops[:30],
    }

