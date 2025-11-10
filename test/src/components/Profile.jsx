import './Profile.css';
import Lottie from 'lottie-react'
import Navbar from './navbar_contact';
import Hero from './Hero';
import water_filling from '../assets/water_filling.json';
import { useState, useEffect, useRef } from 'react';
import { motion } from "motion/react";


const Profile = () => {
    const [progress, setProgress] = useState(0);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const lottieRef = useRef();

    //use effect to update progress
    useEffect(() =>{
        let filled = 0;
        if (username) filled += 50;
        if (password) filled += 50;
        setProgress(filled);
    }, [username, password]);

    // control animation frame
    useEffect(() => {
        let targetFrame = (progress / 100) *100; // assuming 100 frames in the animation
        //let currentFrame = lottieRef.current?.getCurrentFrame() || 0;
        lottieRef.current.playSegments([targetFrame, 100], true);
        
    }, [progress]);

    return(
        <div className="">
            <Navbar />
            <Hero />
            <div id="profile" className="profile-section">
                
                <div className="animation-container">
                    <Lottie 
                    lottieRef={lottieRef}
                    animationData={water_filling} 
                    loop={true}
                    />
                    <div className="login-form">
                        <h2>Login</h2>
                        <div className="form-group">
                            <label htmlFor="username">Username:</label>
                            <input type="text" id="username" name="username"
                            onChange={(e) => setUsername(e.target.value)} 
                            required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Password:</label>
                            <input type="password" id="password" name="password" 
                            onChange={(e) => setPassword(e.target.value)}
                            required />
                        </div> 
                        <motion.button
                            type="submit"
                            className="submit-button"
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.8 }}
                        >
                            Login
                        </motion.button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Profile;