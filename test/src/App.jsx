import Home from "./components/Home";
import Profile from "./components/Profile";
import Profile_new from "./components/SignUp";
import { Routes, Route } from "react-router-dom";
import Hero from "./components/Hero";
import Services from "./components/Services";   

function App() {

    return (
        <Routes>
            {/* Home Page */}
            <Route path="/" element={<Home />} />
            {/*Profile Page*/}
            <Route path="/profile" element={<Profile_new />} />
            {/*Service Page*/}
            <Route path="/services" element={<Services />} />

        </Routes>
    )
}

export default App