import './App.css'
import {type LatLong} from "./Geolocator/Geolocator.tsx";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {LevelOne} from "./Levels/LevelOne.tsx";
import {NotFoundPage} from "./share/404.tsx";

function App() {
    // -42.8749965 147.32166538 ===> Hoibart
    // 51.22111 4.39971 ===> antwerp
    const dummyDest: LatLong = {
        // latitude: -42.8749965,
        // longitude: 147.32166538 //hobart
        // latitude: 51.22111,
        // longitude: 4.39971 //antwerp
        // latitude: -42.9059925,
        // longitude: 147.3257649 //utas
        // latitude: -42.903957,
        // longitude: 147.326121 //drinking fountain
        latitude: -42.903334,
        longitude: 147.325437 //parking
    }

  return (
    <div className="w-full">
        <BrowserRouter>
            <Routes>
                <Route index element={<NotFoundPage />} />
                <Route path="/6russel" element={<LevelOne />} />
            </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App
