import React from 'react';
import './Navigation.css';

export default function Navigation({ currentPage, setCurrentPage }) {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <h2 className="logo">Doctor Appointment System</h2>
                <ul className="nav-menu">
                    <li>
                        <button 
                            className={currentPage === 'home' ? 'active' : ''}
                            onClick={() => setCurrentPage('home')}
                        >
                            Home
                        </button>
                    </li>
                    <li>
                        <button 
                            className={currentPage === 'browse' ? 'active' : ''}
                            onClick={() => setCurrentPage('browse')}
                        >
                            Browse Doctors
                        </button>
                    </li>
                    <li>
                        <button 
                            className={currentPage === 'book' ? 'active' : ''}
                            onClick={() => setCurrentPage('book')}
                        >
                            Book Appointment
                        </button>
                    </li>
                    <li>
                        <button 
                            className={currentPage === 'myappointments' ? 'active' : ''}
                            onClick={() => setCurrentPage('myappointments')}
                        >
                            My Appointments
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
