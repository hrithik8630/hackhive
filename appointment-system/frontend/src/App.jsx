import React, { useState } from 'react';
import BookAppointment from './components/BookAppointment';
import DoctorAppointments from './components/DoctorAppointments';
import RoleLogin from './components/RoleLogin';
import './App.css';

function App() {
    const [session, setSession] = useState(null);

    const handlePatientLogin = (patient) => {
        setSession({ role: 'PATIENT', patient });
    };

    const handleDoctorLogin = (doctor) => {
        setSession({ role: 'DOCTOR', doctor });
    };

    const handleLogout = () => {
        setSession(null);
    };

    return (
        <div className="App">
            {!session ? (
                <RoleLogin
                    onPatientLogin={handlePatientLogin}
                    onDoctorLogin={handleDoctorLogin}
                />
            ) : (
                <main className="main-content">
                    <div className="top-bar">
                        <span>
                            Logged in as {session.role === 'PATIENT' ? 'Patient' : 'Doctor'}
                        </span>
                        <button type="button" onClick={handleLogout}>Logout</button>
                    </div>
                    {session.role === 'PATIENT' ? (
                        <BookAppointment patient={session.patient} />
                    ) : (
                        <DoctorAppointments doctor={session.doctor} />
                    )}
                </main>
            )}
            <footer className="footer">
                <p>&copy; 2024 Doctor Appointment System. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;
