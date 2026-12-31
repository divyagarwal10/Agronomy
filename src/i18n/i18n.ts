import i18n from "i18next";
import {initReactI18next} from "react-i18next";

void i18n.use(initReactI18next).init({
    lng: window.location.pathname.startsWith("#hi") ? "hi" : "en",
    fallbackLng: "en",
    interpolation: {
        escapeValue: false,
    },
    resources: {
        en: {
            navbar: {
                agronomy: "Agronomy",
                dashboard: "Dashboard",
                cropAdvisor: "Crop Advisor",
                cropDoctor: "Crop Doctor",
                smartIrrigation: "Smart Irrigation",
                markets: "Markets",
                pestAndWeed: "Pest & Weed",
                calendar: "Calendar",
                smartFarming: "SMART FARMING",
            },
            weatherAlert: {
                title: "Weather Alert",
                temperature: "Temperature",
                unknownLocation: "Unknown Location",
                heavyRain: "Heavy rainfall expected (45mm+) within 24 hours. Pause irrigation and secure field drainage channels",
                moderateRain: "Moderate Rainfall expected",
                lightRain: "Light rainfall expected",
                veryLightRain: "Very light rainfall expected",
                noRain: "No significant rainfall expected",
                loadingWeather: "Loading weather...",
                viewForecast: "View Forecast",
                dismiss: "Dismiss",
            },
        },
        hi: {
            navbar: {
                agronomy: "एग्रोनॉमी",
                dashboard: "डैशबोर्ड",
                cropAdvisor: "फसल सलाहकार",
                cropDoctor: "फसल डॉक्टर",
                smartIrrigation: "स्मार्ट इरीगेशन",
                markets: "बाजार",
                pestAndWeed: "पेस्ट एवं दुर्बल पौधे",
                calendar: "कैलेंडर",
                smartFarming: "स्मार्ट फार्मिंग",
            },
            weatherAlert: {
                title: "मौसम चेतावनी",
                temperature: "तापमान",
                unknownLocation: "अज्ञात स्थान",
                heavyRain: "अगले 24 घंटों में भारी वर्षा की संभावना (45 मिमी+)। सिंचाई रोकें और खेत की जल निकासी चैनलों को सुरक्षित करें",
                moderateRain: "मध्यम वर्षा की संभावना",
                lightRain: "हल्की वर्षा की संभावना",
                veryLightRain: "बहुत हल्की वर्षा की संभावना",
                noRain: "कोई महत्वपूर्ण वर्षा नहीं होने की संभावना",
                loadingWeather: "मौसम लोड हो रहा है...",
                viewForecast: "पूर्वानुमान देखें",
                dismiss: "नकार देना"
            },
        },
    },
});

export default i18n;