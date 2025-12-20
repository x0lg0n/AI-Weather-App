import { useState } from "react";
import axios from "axios";
import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  Search,
  Wind,
  Droplets,
  Thermometer,
  LayoutDashboard,
  Map,
  Settings,
  User,
} from "lucide-react";
import { cn } from "./utils";

// ⚠️ MAKE SURE YOUR .ENV FILE HAS THE KEY FOR weatherapi.com
const VITE_WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const VITE_GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [aiInsight, setAiInsight] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 1. Handle Search (Updated for WeatherAPI.com)
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);
    setAiInsight("");

    try {
      const url = `https://api.weatherapi.com/v1/current.json?key=${VITE_WEATHER_API_KEY}&q=${city}&aqi=no`;

      const response = await axios.get(url);
      const data = response.data;

      setWeather(data);
      // Fetch AI Insight after getting weather data
      await fetchAIInsight(data);
    } catch (err) {
      // Error Handling for invalid city or API issues
      console.error(err);
      setError("City not found or API Key invalid.");
      setLoading(false);
    }
  };

  // 2. AI Insight
  const fetchAIInsight = async (weatherData) => {
    try {
      const genAI = new GoogleGenerativeAI(VITE_GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });

      const prompt = `
        Act as a witty weather reporter. 
        Weather in ${weatherData.location.name}: ${weatherData.current.temp_c}°C, ${weatherData.current.condition.text}.
        Humidity: ${weatherData.current.humidity}%, Wind: ${weatherData.current.wind_kph} km/h.
        Give a short "Outfit" tip and a fun fact. Keep it under 30 words.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      setAiInsight(response.text());
    } catch (err) {
      console.error("AI Error:", err);
      setAiInsight("My AI brain is frozen. Enjoy the weather anyway!");
    } finally {
      setLoading(false);
    }
  };

  // 3. Dynamic Background Color based on Temperature
  const getBgColor = () => {
    if (!weather) return "from-slate-900 to-slate-800";
    const temp = weather.current.temp_c;
    if (temp > 25) return "from-orange-500 to-amber-500"; // Hot
    if (temp < 10) return "from-blue-900 to-indigo-900"; // Cold
    return "from-blue-500 to-cyan-400"; // Mild
  };

  return (
    <div
      className={cn(
        "h-screen w-screen flex bg-linear-to-br transition-all duration-1000 overflow-hidden text-white",
        getBgColor()
      )}>
      {/* SIDEBAR */}
      <aside className="w-20 md:w-64 bg-white/10 backdrop-blur-md border-r border-white/20 flex flex-col justify-between p-6 z-50">
        <div className="space-y-8">
          <div className="font-bold text-2xl tracking-tighter hidden md:block">
            AI Weather
          </div>
          <nav className="space-y-4">
            <a
              href="#"
              className="flex items-center gap-3 p-3 bg-white/20 rounded-xl transition hover:bg-white/30">
              <LayoutDashboard className="w-5 h-5" />{" "}
              <span className="hidden md:block">Dashboard</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-3 p-3 rounded-xl transition hover:bg-white/10 opacity-70 hover:opacity-100">
              <Map className="w-5 h-5" />{" "}
              <span className="hidden md:block">Map</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-3 p-3 rounded-xl transition hover:bg-white/10 opacity-70 hover:opacity-100">
              <Settings className="w-5 h-5" />{" "}
              <span className="hidden md:block">Settings</span>
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-3 opacity-60">
          <User className="w-5 h-5" />{" "}
          <span className="hidden md:block">Profile</span>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col p-4 md:p-8 overflow-y-auto">
        {/* HEADER */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-light">Welcome back!</h2>
            <p className="opacity-70">
              Check the forecast before you step out.
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="relative w-full max-w-md ml-4">
            <input
              type="text"
              placeholder="Search city..."
              className="w-full bg-white/10 border border-white/20 rounded-xl py-3 pl-12 pr-4 text-white focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40 transition-all"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <Search className="absolute left-4 top-3.5 w-5 h-5 opacity-70" />
          </form>
        </header>

        {/* LOADING & ERROR */}
        {loading && (
          <div className="text-center p-10 animate-pulse">
            Scanning the atmosphere...
          </div>
        )}
        {error && (
          <div className="bg-red-500/20 p-4 rounded-xl mb-4 border border-red-500/50">
            {error}
          </div>
        )}

        {/* DASHBOARD GRID */}
        {weather && (
          <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-[auto_auto] gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* WIDGET 1: Main Weather Card */}
            <div className="md:col-span-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 flex flex-col justify-between h-64 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 transition-transform duration-700">
                {/* Using the icon URL from WeatherAPI */}
                <img
                  src={weather.current.condition.icon}
                  alt="weather icon"
                  className="w-32 h-32 object-cover"
                />
              </div>
              <div>
                <h2 className="text-4xl font-bold">
                  {weather.location.name}, {weather.location.country}
                </h2>
                <p className="text-lg opacity-80 capitalize">
                  {weather.current.condition.text}
                </p>
              </div>
              <div className="text-8xl font-bold tracking-tighter">
                {Math.round(weather.current.temp_c)}°
              </div>
            </div>

            {/* WIDGET 2: AI Insight */}
            <div className="bg-black/20 backdrop-blur-md border border-white/10 rounded-3xl p-6 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-400 to-purple-500"></div>
              <h3 className="text-xs font-bold uppercase tracking-widest opacity-60 mb-4">
                ✨ AI Assistant
              </h3>
              <p className="text-xl italic font-medium leading-relaxed">
                "{aiInsight || "Analyzing weather patterns..."}"
              </p>
            </div>

            {/* WIDGETS 3, 4, 5: Small Stats */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 flex items-center gap-4 hover:bg-white/20 transition-colors">
              <Wind className="w-8 h-8 opacity-70" />
              <div>
                {/* ✅ CHANGED: wind_kph & Label */}
                <div className="text-2xl font-bold">
                  {weather.current.wind_kph}{" "}
                  <span className="text-sm font-normal">km/h</span>
                </div>
                <div className="text-xs opacity-60 uppercase">Wind Speed</div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 flex items-center gap-4 hover:bg-white/20 transition-colors">
              <Droplets className="w-8 h-8 opacity-70" />
              <div>
                {/* ✅ CHANGED: current.humidity */}
                <div className="text-2xl font-bold">
                  {weather.current.humidity}
                  <span className="text-sm font-normal">%</span>
                </div>
                <div className="text-xs opacity-60 uppercase">Humidity</div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 flex items-center gap-4 hover:bg-white/20 transition-colors">
              <Thermometer className="w-8 h-8 opacity-70" />
              <div>
                {/* ✅ CHANGED: feelslike_c */}
                <div className="text-2xl font-bold">
                  {Math.round(weather.current.feelslike_c)}°
                </div>
                <div className="text-xs opacity-60 uppercase">Feels Like</div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
