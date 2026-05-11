import { notFound } from "next/navigation";
import { PrismaClient } from "@prisma/client";
import { MapPin, Mountain, Cloud, Wind, Droplets } from "lucide-react";
import CommentForm from "@/components/CommentForm";

const prisma = new PrismaClient();

// Weather API Function (Open-Meteo is free and doesn't require an API key)
async function getWeather(lat, lon) {
  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m&timezone=auto`,
      { next: { revalidate: 3600 } } // Cache for 1 hour
    );
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("Weather fetch error:", error);
    return null;
  }
}

function getWeatherIcon(code) {
  // Simple mapping based on WMO weather interpretation codes
  if (code <= 3) return "🌤️";
  if (code <= 67) return "🌧️";
  if (code <= 77) return "❄️";
  return "☁️";
}

export default async function LikyaPage({ params }) {
  const { id } = await params;
  const locationId = parseInt(id, 10);

  if (isNaN(locationId)) {
    notFound();
  }

  // Get location data
  const location = await prisma.location.findUnique({
    where: { id: locationId },
    include: {
      comments: {
        where: { isApproved: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!location) {
    // Return a dummy location for demonstration if DB is empty
    return (
       <div className="min-h-screen bg-neutral-950 text-neutral-50 pb-20">
         <div className="p-6 text-center mt-20">
            <h1 className="text-2xl font-bold text-red-500">Lokasyon Bulunamadı</h1>
            <p className="mt-4 text-neutral-400">Veritabanına henüz lokasyon eklenmemiş olabilir.</p>
         </div>
       </div>
    )
  }

  // Fetch weather data
  const weatherData = await getWeather(location.latitude, location.longitude);
  const currentTemp = weatherData?.current?.temperature_2m;
  const weatherCode = weatherData?.current?.weather_code;
  const windSpeed = weatherData?.current?.wind_speed_10m;
  const humidity = weatherData?.current?.relative_humidity_2m;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 pb-20 font-sans selection:bg-emerald-500/30">
      
      {/* Header Image / Video Placeholder area */}
      <div className="relative w-full aspect-video bg-neutral-900 border-b border-neutral-800 shadow-2xl overflow-hidden">
         {location.youtubeId ? (
            <iframe
              className="w-full h-full absolute inset-0"
              src={`https://www.youtube.com/embed/${location.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${location.youtubeId}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-neutral-500">
               Video Bulunamadı
            </div>
          )}
          
          {/* Overlay gradient for text readability if we had text over video */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80 pointer-events-none"></div>
      </div>

      <div className="max-w-md mx-auto px-5 -mt-6 relative z-10">
        
        {/* Title Card */}
        <div className="bg-neutral-900/80 backdrop-blur-xl border border-neutral-800/50 rounded-3xl p-6 shadow-xl mb-6 transform transition-all hover:scale-[1.01]">
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">{location.name}</h1>
          <div className="flex items-center text-emerald-400 text-sm font-medium">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{location.district}, Antalya</span>
          </div>
          
          {location.description && (
             <p className="mt-4 text-neutral-400 text-sm leading-relaxed">
               {location.description}
             </p>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {/* Altitude */}
          <div className="bg-gradient-to-br from-neutral-900 to-neutral-900/50 border border-neutral-800 rounded-2xl p-5 flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden group">
            <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <Mountain className="w-8 h-8 text-emerald-500 mb-3" strokeWidth={1.5} />
            <span className="text-3xl font-bold text-white mb-1">{location.altitude}<span className="text-lg text-neutral-500 font-normal">m</span></span>
            <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Rakım</span>
          </div>

          {/* Weather */}
          <div className="bg-gradient-to-br from-neutral-900 to-neutral-900/50 border border-neutral-800 rounded-2xl p-5 flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden group">
             <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
             {currentTemp !== undefined ? (
               <>
                 <div className="text-3xl mb-1">{getWeatherIcon(weatherCode)}</div>
                 <span className="text-3xl font-bold text-white mb-1">{Math.round(currentTemp)}°<span className="text-lg text-neutral-500 font-normal">C</span></span>
                 <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Şu An</span>
               </>
             ) : (
                <>
                  <Cloud className="w-8 h-8 text-blue-400 mb-3" strokeWidth={1.5} />
                  <span className="text-sm text-neutral-400">Veri yok</span>
                </>
             )}
          </div>
          
          {/* Extra Weather Stats (Optional, visible if data exists) */}
           {windSpeed !== undefined && (
            <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-4 flex items-center col-span-2">
              <Wind className="w-5 h-5 text-neutral-400 mr-3" />
              <div className="flex-1">
                <div className="text-xs text-neutral-500 uppercase tracking-wider">Rüzgar</div>
                <div className="text-sm font-medium">{windSpeed} km/h</div>
              </div>
              <div className="h-8 w-px bg-neutral-800 mx-4"></div>
              <Droplets className="w-5 h-5 text-blue-400 mr-3" />
               <div>
                <div className="text-xs text-neutral-500 uppercase tracking-wider">Nem</div>
                <div className="text-sm font-medium">%{humidity}</div>
              </div>
            </div>
           )}
        </div>

        {/* Comments Section */}
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-6 flex items-center">
            <span className="w-8 h-1 bg-emerald-500 rounded-full mr-3"></span>
            Yolcu Defteri
          </h2>
          
          <CommentForm locationId={location.id} />

          {/* Comments List */}
          <div className="space-y-4">
             {location.comments.length > 0 ? (
                location.comments.map((comment) => (
                   <div key={comment.id} className="bg-neutral-900/40 border border-neutral-800/50 rounded-2xl p-5">
                      <div className="flex justify-between items-start mb-2">
                         <span className="font-semibold text-emerald-400">{comment.author}</span>
                         <span className="text-xs text-neutral-600">{new Date(comment.createdAt).toLocaleDateString('tr-TR')}</span>
                      </div>
                      <p className="text-sm text-neutral-300 leading-relaxed">{comment.content}</p>
                   </div>
                ))
             ) : (
                <div className="text-center py-8 text-neutral-500 text-sm">
                   Henüz not bırakılmamış. İlk yazan siz olun!
                </div>
             )}
          </div>
        </div>

      </div>
    </div>
  );
}
