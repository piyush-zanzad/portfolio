import React, { useState } from 'react';
import { 
  Sun, 
  Cloud, 
  CloudSun, 
  CloudRain, 
  Wind, 
  Droplets, 
  Eye, 
  Sunrise, 
  Sunset, 
  Compass, 
  Gauge, 
  MapPin, 
  Thermometer, 
  ShieldAlert,
  Search
} from 'lucide-react';
import { useOSStore } from '../store/useOSStore';

const cityData = {
  Nagpur: {
    temp: 29,
    condition: 'Mostly Sunny',
    high: 32,
    low: 18,
    aqi: 88,
    aqiStatus: 'Moderate',
    uvIndex: 6,
    uvStatus: 'Moderate',
    humidity: 46,
    dewPoint: 16,
    windSpeed: 10,
    windDir: 'ENE',
    pressure: 1013,
    visibility: 10,
    feelsLike: 30,
    sunrise: '06:26 AM',
    sunset: '05:36 PM',
    hourly: [
      { time: 'Now', temp: 29, icon: 'sun' },
      { time: '1 PM', temp: 31, icon: 'sun' },
      { time: '2 PM', temp: 32, icon: 'sun' },
      { time: '3 PM', temp: 32, icon: 'sun' },
      { time: '4 PM', temp: 31, icon: 'cloud-sun' },
      { time: '5 PM', temp: 29, icon: 'sun' },
      { time: '6 PM', temp: 26, icon: 'sunset' },
      { time: '7 PM', temp: 24, icon: 'moon' },
      { time: '8 PM', temp: 23, icon: 'moon' },
      { time: '9 PM', temp: 22, icon: 'moon' },
    ],
    daily: [
      { day: 'Today', condition: 'Mostly Sunny', icon: 'sun', min: 18, max: 32 },
      { day: 'Fri', condition: 'Sunny', icon: 'sun', min: 17, max: 31 },
      { day: 'Sat', condition: 'Clear', icon: 'sun', min: 18, max: 32 },
      { day: 'Sun', condition: 'Partly Cloudy', icon: 'cloud-sun', min: 19, max: 30 },
      { day: 'Mon', condition: 'Sunny', icon: 'sun', min: 17, max: 31 },
      { day: 'Tue', condition: 'Clear', icon: 'sun', min: 18, max: 33 },
      { day: 'Wed', condition: 'Sunny', icon: 'sun', min: 19, max: 33 },
    ]
  },
  Mumbai: {
    temp: 31,
    condition: 'Humid & Sunny',
    high: 33,
    low: 24,
    aqi: 124,
    aqiStatus: 'Unhealthy for Sensitive',
    uvIndex: 7,
    uvStatus: 'High',
    humidity: 68,
    dewPoint: 22,
    windSpeed: 14,
    windDir: 'W',
    pressure: 1011,
    visibility: 8,
    feelsLike: 36,
    sunrise: '06:45 AM',
    sunset: '05:58 PM',
    hourly: [
      { time: 'Now', temp: 31, icon: 'sun' },
      { time: '1 PM', temp: 33, icon: 'sun' },
      { time: '2 PM', temp: 33, icon: 'sun' },
      { time: '3 PM', temp: 32, icon: 'cloud-sun' },
      { time: '4 PM', temp: 31, icon: 'sun' },
      { time: '5 PM', temp: 30, icon: 'sun' },
      { time: '6 PM', temp: 28, icon: 'sunset' },
    ],
    daily: [
      { day: 'Today', condition: 'Humid', icon: 'sun', min: 24, max: 33 },
      { day: 'Fri', condition: 'Sunny', icon: 'sun', min: 24, max: 33 },
      { day: 'Sat', condition: 'Hazy', icon: 'cloud-sun', min: 25, max: 34 },
      { day: 'Sun', condition: 'Sunny', icon: 'sun', min: 24, max: 33 },
    ]
  },
  Bengaluru: {
    temp: 24,
    condition: 'Pleasant & Breezy',
    high: 27,
    low: 16,
    aqi: 54,
    aqiStatus: 'Good',
    uvIndex: 5,
    uvStatus: 'Moderate',
    humidity: 58,
    dewPoint: 15,
    windSpeed: 16,
    windDir: 'E',
    pressure: 1016,
    visibility: 10,
    feelsLike: 24,
    sunrise: '06:21 AM',
    sunset: '05:50 PM',
    hourly: [
      { time: 'Now', temp: 24, icon: 'cloud-sun' },
      { time: '1 PM', temp: 26, icon: 'sun' },
      { time: '2 PM', temp: 27, icon: 'sun' },
      { time: '3 PM', temp: 26, icon: 'cloud' },
      { time: '4 PM', temp: 25, icon: 'cloud-sun' },
      { time: '5 PM', temp: 24, icon: 'cloud' },
      { time: '6 PM', temp: 22, icon: 'sunset' },
    ],
    daily: [
      { day: 'Today', condition: 'Pleasant', icon: 'cloud-sun', min: 16, max: 27 },
      { day: 'Fri', condition: 'Partly Cloudy', icon: 'cloud', min: 16, max: 26 },
      { day: 'Sat', condition: 'Clear', icon: 'sun', min: 17, max: 28 },
      { day: 'Sun', condition: 'Sunny', icon: 'sun', min: 17, max: 28 },
    ]
  }
};

export default function Weather() {
  const { theme } = useOSStore();
  const [selectedCity, setSelectedCity] = useState('Nagpur');
  const [unit, setUnit] = useState('C'); // 'C' | 'F'

  const current = cityData[selectedCity] || cityData.Nagpur;

  const toTemp = (celsius) => {
    if (unit === 'F') {
      return Math.round((celsius * 9) / 5 + 32);
    }
    return celsius;
  };

  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'sun':
        return <Sun size={18} className="text-amber-400" />;
      case 'cloud':
        return <Cloud size={18} className="text-slate-300" />;
      case 'cloud-sun':
        return <CloudSun size={18} className="text-amber-300" />;
      case 'rain':
        return <CloudRain size={18} className="text-blue-400" />;
      default:
        return <Sun size={18} className="text-amber-400" />;
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 select-none bg-gradient-to-b from-sky-600 via-sky-700 to-indigo-900 text-white overflow-y-auto no-scrollbar relative">
      {/* City Switcher Top Header */}
      <div className="h-11 px-5 flex items-center justify-between border-b border-white/10 bg-black/15 backdrop-blur-md shrink-0 sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-red-400" />
          <div className="flex gap-1.5">
            {Object.keys(cityData).map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedCity === city
                    ? 'bg-white/20 text-white shadow-sm'
                    : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Temperature Unit Toggle */}
        <div className="flex items-center bg-black/20 rounded-lg p-0.5 border border-white/10 text-xs font-bold">
          <button
            onClick={() => setUnit('C')}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              unit === 'C' ? 'bg-white/30 text-white' : 'text-white/60'
            }`}
          >
            °C
          </button>
          <button
            onClick={() => setUnit('F')}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              unit === 'F' ? 'bg-white/30 text-white' : 'text-white/60'
            }`}
          >
            °F
          </button>
        </div>
      </div>

      {/* Main Weather Hero Card */}
      <div className="p-6 flex flex-col items-center text-center">
        <span className="text-xs uppercase tracking-widest font-bold text-sky-200 mb-1">
          {selectedCity}, Maharashtra
        </span>
        <h1 className="text-6xl font-light tracking-tighter my-1">
          {toTemp(current.temp)}°
        </h1>
        <p className="text-sm font-semibold text-sky-100">{current.condition}</p>
        <div className="flex gap-3 text-xs font-medium text-sky-200 mt-1">
          <span>H: {toTemp(current.high)}°</span>
          <span>&bull;</span>
          <span>L: {toTemp(current.low)}°</span>
        </div>
      </div>

      {/* Hourly Forecast Bar */}
      <div className="px-6 pb-4">
        <div className="p-4 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 flex flex-col gap-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-200 uppercase tracking-wider">
            <Sun size={13} /> Hourly Forecast
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pt-2">
            {current.hourly.map((h, i) => (
              <div key={i} className="flex flex-col items-center gap-2 min-w-[50px] shrink-0">
                <span className="text-[11px] font-medium text-sky-100">{h.time}</span>
                <div className="my-0.5">{renderIcon(h.icon)}</div>
                <span className="text-xs font-bold">{toTemp(h.temp)}°</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 10-Day Forecast & Metrics Grid */}
      <div className="px-6 pb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 10-Day Forecast Card */}
        <div className="p-4 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 flex flex-col gap-2.5">
          <span className="text-[11px] font-bold text-sky-200 uppercase tracking-wider">
            7-Day Forecast
          </span>
          <div className="flex flex-col divide-y divide-white/5">
            {current.daily.map((d, idx) => (
              <div key={idx} className="py-2.5 flex items-center justify-between text-xs font-medium">
                <span className="w-16 font-semibold">{d.day}</span>
                <div className="flex items-center gap-2 w-28">
                  {renderIcon(d.icon)}
                  <span className="text-[11px] text-sky-200 truncate">{d.condition}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sky-300 w-6 text-right">{toTemp(d.min)}°</span>
                  <div className="w-16 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-amber-400 opacity-80"></div>
                  <span className="w-6 text-right font-bold">{toTemp(d.max)}°</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Metrics Tiles Grid */}
        <div className="grid grid-cols-2 gap-3 content-start">
          {/* UV Index */}
          <div className="p-3.5 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-sky-200 uppercase flex items-center gap-1">
              <Sun size={12} /> UV Index
            </span>
            <div className="my-2">
              <span className="text-2xl font-bold">{current.uvIndex}</span>
              <p className="text-[11px] font-medium text-sky-100 mt-0.5">{current.uvStatus}</p>
            </div>
            <span className="text-[9px] text-sky-300">Moderate levels rest of day</span>
          </div>

          {/* Wind */}
          <div className="p-3.5 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-sky-200 uppercase flex items-center gap-1">
              <Wind size={12} /> Wind
            </span>
            <div className="my-2">
              <span className="text-2xl font-bold">{current.windSpeed} <span className="text-xs font-normal">km/h</span></span>
              <p className="text-[11px] font-medium text-sky-100 mt-0.5">{current.windDir} breeze</p>
            </div>
            <span className="text-[9px] text-sky-300">Gusts up to 18 km/h</span>
          </div>

          {/* Air Quality */}
          <div className="p-3.5 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-sky-200 uppercase flex items-center gap-1">
              <Gauge size={12} /> Air Quality
            </span>
            <div className="my-2">
              <span className="text-2xl font-bold">{current.aqi}</span>
              <p className="text-[11px] font-medium text-sky-100 mt-0.5">{current.aqiStatus}</p>
            </div>
            <span className="text-[9px] text-sky-300">AQI scale 0–500</span>
          </div>

          {/* Humidity */}
          <div className="p-3.5 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-sky-200 uppercase flex items-center gap-1">
              <Droplets size={12} /> Humidity
            </span>
            <div className="my-2">
              <span className="text-2xl font-bold">{current.humidity}%</span>
              <p className="text-[11px] font-medium text-sky-100 mt-0.5">Dew point is {current.dewPoint}°</p>
            </div>
            <span className="text-[9px] text-sky-300">Comfortable indoor level</span>
          </div>

          {/* Sunrise / Sunset */}
          <div className="p-3.5 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-sky-200 uppercase flex items-center gap-1">
              <Sunrise size={12} /> Sunrise
            </span>
            <div className="my-2">
              <span className="text-lg font-bold">{current.sunrise}</span>
              <p className="text-[10px] text-sky-200 mt-0.5">Sunset: {current.sunset}</p>
            </div>
            <span className="text-[9px] text-sky-300">Daylight: 11h 10m</span>
          </div>

          {/* Visibility */}
          <div className="p-3.5 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-sky-200 uppercase flex items-center gap-1">
              <Eye size={12} /> Visibility
            </span>
            <div className="my-2">
              <span className="text-2xl font-bold">{current.visibility} <span className="text-xs font-normal">km</span></span>
              <p className="text-[11px] font-medium text-sky-100 mt-0.5">Perfect visibility</p>
            </div>
            <span className="text-[9px] text-sky-300">Clear horizon</span>
          </div>
        </div>
      </div>
    </div>
  );
}
