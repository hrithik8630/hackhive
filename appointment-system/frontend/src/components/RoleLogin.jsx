import React, { useEffect, useState } from 'react';
import { doctorService } from '../services/ApiService';
import './RoleLogin.css';

export default function RoleLogin({ onPatientLogin, onDoctorLogin }) {
    const [role, setRole] = useState('PATIENT');
    const [patientName, setPatientName] = useState('');
    const [patientEmail, setPatientEmail] = useState('');
    const [doctorId, setDoctorId] = useState('');
    const [doctorEmail, setDoctorEmail] = useState('');
    const [doctors, setDoctors] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadDoctors = async () => {
            try {
                const response = await doctorService.getAllDoctors();
                setDoctors(response.data || []);
            } catch (err) {
                setDoctors([]);
            }
        };

        loadDoctors();
    }, []);

    const submitPatient = (e) => {
        e.preventDefault();
        setError('');

        if (!patientName.trim() || !patientEmail.trim()) {
            setError('Patient name and email are required.');
            return;
        }

        onPatientLogin({
            name: patientName.trim(),
            email: patientEmail.trim()
        });
    };

    const submitDoctor = (e) => {
        e.preventDefault();
        setError('');

        if (!doctorId || !doctorEmail.trim()) {
            setError('Doctor and email are required.');
            return;
        }

        const selectedDoctor = doctors.find((doctor) => String(doctor.id) === String(doctorId));
        if (!selectedDoctor) {
            setError('Selected doctor was not found.');
            return;
        }

        if (selectedDoctor.email.toLowerCase() !== doctorEmail.trim().toLowerCase()) {
            setError('Doctor email does not match selected doctor.');
            return;
        }

        onDoctorLogin(selectedDoctor);
    };

    return (
        <div className="role-login-wrap">
            <div className="role-login-card">
                <h1>Doctor Appointment System</h1>
                <p className="subtitle">Login with your role</p>

                <div className="role-tabs" role="tablist" aria-label="Role Tabs">
                    <button
                        type="button"
                        className={role === 'PATIENT' ? 'active' : ''}
                        onClick={() => {
                            setRole('PATIENT');
                            setError('');
                        }}
                    >
                        Patient
                    </button>
                    <button
                        type="button"
                        className={role === 'DOCTOR' ? 'active' : ''}
                        onClick={() => {
                            setRole('DOCTOR');
                            setError('');
                        }}
                    >
                        Doctor
                    </button>
                </div>

                {error && <div className="login-error">{error}</div>}

                {role === 'PATIENT' ? (
                    <form onSubmit={submitPatient} className="login-form">
                        <label htmlFor="patientName">Patient Name</label>
                        <input
                            id="patientName"
                            type="text"
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                            placeholder="Enter your full name"
                        />

                        <label htmlFor="patientEmail">Patient Email</label>
                        <input
                            id="patientEmail"
                            type="email"
                            value={patientEmail}
                            onChange={(e) => setPatientEmail(e.target.value)}
                            placeholder="Enter your email"
                        />

                        <button type="submit">Continue as Patient</button>
                    </form>
                ) : (
                    <form onSubmit={submitDoctor} className="login-form">
                        <label htmlFor="doctorId">Doctor</label>
                        <select
                            id="doctorId"
                            value={doctorId}
                            onChange={(e) => setDoctorId(e.target.value)}
                        >
                            <option value="">Select doctor</option>
                            {doctors.map((doctor) => (
                                <option key={doctor.id} value={doctor.id}>
                                    {doctor.name} ({doctor.specialty?.name || 'Specialty'})
                                </option>
                            ))}
                        </select>

                        <label htmlFor="doctorEmail">Doctor Email</label>
                        <input
                            id="doctorEmail"
                            type="email"
                            value={doctorEmail}
                            onChange={(e) => setDoctorEmail(e.target.value)}
                            placeholder="Enter registered doctor email"
                        />

                        <button type="submit">Continue as Doctor</button>
                    </form>
                )}
            </div>
        </div>
    );
}
