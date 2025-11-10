import './SignUp.css';
import Lottie from 'lottie-react'
import Navbar from './navbar_contact';
import Hero from './Hero';
import React, { useState } from 'react';
import Spline from '@splinetool/react-spline';
import { motion } from "motion/react";

const Profile_new = () => {
    const [name, setName] = useState("");
    const [mail, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setconfirmPassword] = useState("");
    const [showLogin, setShowLogin]= useState("");
    const [showSpline, setShowSpline] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(!showLogin){
            if(password != confirmPassword){
                alert("Passwords do not match!");
                return;
            }
            await registerUser(name, mail, password);
        }
        else{
            const success = await checkUser(mail, password);
            if(success){
                setShowSpline(true);
            }
        }
    };

    return(
        <div className="">
            <Navbar />
            <Hero />
            <div id="profile" className="loginWrapper">
                <div className="loginDialog">
                    <div className="loginForm">
                        <div className="SignUp_Header">
                            <h1>{showLogin ? "LogIn" : "SignUp"}</h1>
                        </div>
                        <div className="SignUp_Footer">
                            <h4>
                                {showLogin
                                ? "Don't have an account? "
                                : "Already have an account? "}
                                <button
                                type="button"
                                onClick={() => setShowLogin(!showLogin)}
                                >
                                {showLogin ? "SignUp" : "LogIn"}
                                </button>
                            </h4>
                            {/* <h4>Alreay have an account?{" "}
                                <button data-hook="login-button" onClick={Profile}>
                                LogIn
                                </button>
                            </h4> */}
                        </div>
                        <form className="SignUpFrom" onSubmit={handleSubmit}>
                            {!showLogin && (
                            <>
                                <label htmlFor="name">Name</label>
                                <input type="text" placeholder="Enter Name" 
                                    value={name} required onChange={(e) => setName(e.target.value)}/>
                            </>
                            )}
                            <label htmlFor="email">Email</label>
                            <input type="text" placeholder="Enter Email" 
                                value={mail} required onChange={(e) => setEmail(e.target.value)}/>
                            <label htmlFor="password">Password</label>
                            <input type="text" placeholder="Password" 
                                value={password} required onChange={(e) => setPassword(e.target.value)}/>
                            
                            {!showLogin && (
                            <>
                                <label htmlFor="password">Confirm Password</label>
                                <input type="text" placeholder="Confirm Password" value={confirmPassword} required onChange={(e) => setconfirmPassword(e.target.value)}/>
                            </>
                            )}
                            <motion.button type="submit" data-hook={showLogin ? "login-button" : "signup-button" }
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.2 }} 
                            >
                                {showLogin ? "LogIn" : "SignUp"}
                            </motion.button>
                            {/*                             
                            <button type="submit" data-hook="SignUp-button">
                                SignUp
                            </button> */}
                            {/* ✅ Show Spline overlay when login is successful */}
                            {showSpline && (
                                <div
                                    style={{
                                        position: "fixed",
                                        top: 0,
                                        left: 0,
                                        width: "100%",
                                        height: "100%",
                                        backgroundColor: "black",
                                        zIndex: 9999,
                                    }}
                                >
                                    <Spline scene="https://prod.spline.design/1b3wlWi1VqZHBgyI/scene.splinecode" />
                                    
                                    
                                </div>
                            )}
                        </form>
                        <div className="divider">
                            
                        </div>
                        <div className="SignUp_social"
                            data-theme="filled_blue"
                            data-text="signup_with">
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
async function registerUser(name, mail, password){
        const response = await fetch("https://localhost:7115/api/Login/signup", {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, mail, password }),
        });
        if(response.ok)
        {
            return true;
        } 
        else 
        {
            const error =await response.text();
            alert(error);
            postMessage.error("Email already exist");
        }
    }

    async function checkUser(mail, password) {
        const response = await fetch("https://localhost:7115/api/Login/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mail, password }),
        });
        if(response.ok)
        {
            const data = await response.json();
            console.log("User saved:", data);
            return true;
        } 
        else 
        {
            const errordata = await response.text();
            console.error("Login failed",  errordata);
        }
        
    }
  

export default Profile_new;