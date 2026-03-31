import React from 'react';
import './Home.css';

export default function Home() {
    return (
        <div className="home-container">
            <div className="hero">
                <h1>Welcome to Doctor Appointment System</h1>
                <p>Book your appointment with the best doctors online or visit in-clinic</p>
            </div>

            <div className="features">
                <div className="feature-card">
                    <h3>Browse Specialties & Doctors</h3>
                    <p>Search and filter doctors by specialty and consultation mode</p>
                </div>
                <div className="feature-card">
                    <h3>Easy Booking</h3>
                    <p>Book appointments online or in-clinic with just a few clicks</p>
                </div>
                <div className="feature-card">
                    <h3>Manage Appointments</h3>
                    <p>View, update, and cancel your appointments anytime</p>
                </div>
                <div className="feature-card">
                    <h3>Different Doctors</h3>
                    <p>Online and offline appointments use different doctors as per policy</p>
                </div>
                <div className="feature-card">
                    <h3>Instant Confirmation</h3>
                    <p>Get instant confirmation with mode-specific details</p>
                </div>
                <div className="feature-card">
                    <h3>Secure & Reliable</h3>
                    <p>Your appointment data is secure and encrypted</p>
                </div>
            </div>
        </div>
    );
}
