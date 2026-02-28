import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <div className="hero">
            <div className="hero-content">
                <h1>Welcome to My Personal Branding!</h1>
                <h2>Your Subtitle Here</h2>
                <p>This is a description of who I am and what I do. Feel free to explore my work and connect with me!</p>
                <div className="call-to-actions">
                    <button className="btn portfolio-btn">View Portfolio</button>
                    <button className="btn contact-btn">Contact</button>
                </div>
            </div>
            <img src="profile-image-url" alt="Profile" className="profile-image" />
            <div className="scroll-indicator">Scroll Down</div>
        </div>
    );
};

export default Hero;