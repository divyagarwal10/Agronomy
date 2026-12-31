import Navbar from "./Components/Navbar";
import WeatherAlert from "./Components/WeatherAlert";
import {useState, useEffect} from 'react'
import "./i18n/i18n";
function App() {

  const [showAlert, setShowAlert] = useState<boolean>(true);
  return (
    <div className="App">
      <Navbar />
      <WeatherAlert showAlert={showAlert} setShowAlert={setShowAlert} />
    </div>
  )
}

export default App
