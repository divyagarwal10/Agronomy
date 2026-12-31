import { useState, useEffect } from "react";
import { type LocationState } from "./Navbar";
import { useTranslation } from "react-i18next";
import warningIcon from "../assets/vector.svg";

type Weather = {
    temperature: number;
    dailyRainSum: number;
    weatherCode: number;
    weeklyRainSum: number;
}

type Place = {
    city: string | null;
    state: string | null;
};


function WeatherAlert({ showAlert, setShowAlert }) {


    const [weather, setWeather] = useState<Weather | null>(null);
    const [location, setLocation] = useState<LocationState>(null);
    const { t } = useTranslation("weatherAlert");
    const [isFadingOut, setIsFadingOut] = useState(false);

    const dismissAlert = () => {
        setIsFadingOut(true);

        window.setTimeout(() => {
            setShowAlert(false);
        }, 300);
    };

    const [place, setPlace] = useState<Place>({
        city: null,
        state: null,
    });
    useEffect(() => {
        if (!navigator.geolocation) {
            console.warn("Geolocation is not supported by this browser.");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            ({ coords }) => {
                setLocation({
                    latitude: coords.latitude,
                    longitude: coords.longitude,
                });
            },
            (error) => {
                console.error("Location unavailable:", error.message);
            }
        );
    }, []);

    useEffect(() => {
        if (!location) return;

        const fetchWeather = async () => {
            const params = new URLSearchParams({
                latitude: String(location.latitude),
                longitude: String(location.longitude),
                current: "temperature_2m,precipitation,weather_code",
                daily: "temperature_2m_max,temperature_2m_min,precipitation_sum",
                timezone: "auto",
                forecast_days: "7",
            });

            const response = await fetch(
                `https://api.open-meteo.com/v1/forecast?${params}`
            );

            if (!response.ok) throw new Error("Weather request failed");

            const data = await response.json();
            setWeather({
                temperature: data.current.temperature_2m,
                weatherCode: data.current.weather_code,
                weeklyRainSum: data.daily.precipitation_sum.reduce((sum: number, dailyRain: number) => sum + dailyRain, 0),
                dailyRainSum: data.daily.precipitation_sum[0], // Placeholder, as the API may not provide monthly data directly
            });
        };

        fetchWeather().catch(console.error);
    }, [location]);

    useEffect(() => {
        if (!location) return;

        const getPlaceName = async () => {
            const params = new URLSearchParams({
                latitude: String(location.latitude),
                longitude: String(location.longitude),
                localityLanguage: "en",
            });

            const response = await fetch(
                `https://api.bigdatacloud.net/data/reverse-geocode-client?${params}`
            );

            if (!response.ok) {
                throw new Error("Reverse-geocoding request failed");
            }

            const data = await response.json();

            setPlace({
                city: data.city || data.locality || data.principalSubdivision || null,
                state: data.principalSubdivision || data.region || null,
            });
        };

        getPlaceName().catch((error) => {
            console.error("Could not determine place:", error);
        });
    }, [location]);

    const alertClasses =
        !weather
            ? "border-l-gray-500 border-l-[5px] bg-gray-100 text-gray-500"
            : weather.dailyRainSum > 0 && weather.dailyRainSum < 7.5
                ? "border-l-blue-500 border-l-[5px] bg-blue-100 text-blue-500"
                : weather.dailyRainSum >= 7.5 && weather.dailyRainSum < 50
                    ? "border-l-yellow-500 border-l-[5px] bg-yellow-100 text-yellow-500"
                    : weather.dailyRainSum >= 50
                        ? "border-l-red-500 border-l-[5px] bg-red-100 text-red-500"
                        : "border-l-gray-500 border-l-[5px] bg-gray-200 text-gray-500";
    const alertIcon =
        !weather
            ? "bg-mint"
            : weather.dailyRainSum > 0 && weather.dailyRainSum < 7.5
                ? "bg-blue-300"
                : weather.dailyRainSum >= 7.5 && weather.dailyRainSum < 50
                    ? "bg-yellow-300"
                    : weather.dailyRainSum >= 50
                        ? "bg-red-300"
                        : "bg-gray-300";




    if (!showAlert) {
        return;
    }
    else {

        return (
            <div className={`transition-all duration-500 flex w-fill pt-[14px] pb-[14px] pr[18px] pl-[18px] m-[16px] ${alertClasses} rounded-lg shadow-md ${isFadingOut ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"}`}>
                <div className={`flex size-12 shrink-0 items-center justify-center rounded-[25%] mr-[10px] ${alertIcon}`}>
                    <img src={warningIcon} className="w-[17px] h-[17px]" alt="Warning" />
                </div>
                <div className="flex-2">
                    <h2 className="text-[15px] font-bree font-bold mb-2 leading-[21.2px]">{t("title")} {place.city && place.state ? `${place.city}, ${place.state}` : t("unknownLocation")}</h2>
                    <p className="font-sans text-[14px]">{weather
                        ? `${weather.dailyRainSum > 50 ? t("heavyRain") : weather.dailyRainSum > 20 ? t("moderateRain") : weather.weeklyRainSum > 7.5 ? t("lightRain") : weather.weeklyRainSum > 2.5 ? t("veryLightRain") : t("noRain")}`
                        : t("loadingWeather")}</p>
                </div>
                <div className="flex justify-items-center gap-[15px] pr-[30px]">
                    <button className="bg-[#9D242A] items-center text-white pt-[9px] pb-[9px] pl-[13px] pr-[13px] rounded-[9px] transition-colors duration-300 hover:bg-[#7C1C21] cursor-pointer">
                        {t("viewForecast")}
                    </button>
                    <button className="bg-white items-center text-[#9D242A] border border-[1px] border-[#9D242A] pt-[9px] pb-[9px] pl-[13px] pr-[13px] rounded-[9px] transition-colors duration-300 hover:bg-[#D3D3D3] cursor-pointer" onClick={dismissAlert}>
                        {t("dismiss")}
                    </button>
                </div>
            </div>
        )
    }
}

export default WeatherAlert;