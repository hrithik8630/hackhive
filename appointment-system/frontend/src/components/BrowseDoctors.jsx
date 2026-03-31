import React, { useState, useEffect } from 'react';
import { specialtyService, doctorService } from '../services/ApiService';
import './BrowseDoctors.css';

export default function BrowseDoctors() {
    const [specialties, setSpecialties] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [selectedSpecialty, setSelectedSpecialty] = useState('');
    const [selectedMode, setSelectedMode] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadSpecialties();
    }, []);

    const loadSpecialties = async () => {
        try {
            const response = await specialtyService.getAllSpecialties();
            setSpecialties(response.data);
        } catch (error) {
            console.error('Error loading specialties:', error);
        }
    };

    const loadDoctors = async () => {
        setLoading(true);
        try {
            let response;
            if (selectedSpecialty && selectedMode) {
                response = await doctorService.getDoctorsBySpecialtyAndMode(selectedSpecialty, selectedMode);
            } else if (selectedSpecialty) {
                response = await doctorService.getDoctorsBySpecialty(selectedSpecialty);
            } else if (selectedMode) {
                response = await doctorService.getDoctorsByMode(selectedMode);
            } else {
                response = await doctorService.getAllDoctors();
            }
            setDoctors(response.data);
        } catch (error) {
            console.error('Error loading doctors:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilter = () => {
        loadDoctors();
    };

    return (
        <div className="browse-doctors-container">
            <h1>Browse Doctors & Specialities</h1>
            
            <div className="filters">
                <div className="filter-group">
                    <label>Specialty:</label>
                    <select value={selectedSpecialty} onChange={(e) => setSelectedSpecialty(e.target.value)}>
                        <option value="">All Specialties</option>
                        {specialties.map(specialty => (
                            <option key={specialty.id} value={specialty.id}>
                                {specialty.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label>Mode:</label>
                    <select value={selectedMode} onChange={(e) => setSelectedMode(e.target.value)}>
                        <option value="">All Modes</option>
                        <option value="ONLINE">Online (Teleconsultation)</option>
                        <option value="OFFLINE">Offline (In-Clinic)</option>
                        <option value="BOTH">Both</option>
                    </select>
                </div>

                <button onClick={handleFilter} className="filter-btn">Search</button>
            </div>

            {loading && <p>Loading doctors...</p>}

            <div className="doctors-grid">
                {doctors.map(doctor => (
                    <div key={doctor.id} className="doctor-card">
                        <h3>{doctor.name}</h3>
                        <p><strong>Specialty:</strong> {doctor.specialty.name}</p>
                        <p><strong>Qualification:</strong> {doctor.qualification}</p>
                        <p><strong>Mode:</strong> {doctor.mode}</p>
                        <p><strong>Email:</strong> {doctor.email}</p>
                        <p><strong>Phone:</strong> {doctor.phone}</p>
                        <button className="book-btn">Book Appointment</button>
                    </div>
                ))}
            </div>

            {doctors.length === 0 && !loading && <p>No doctors found</p>}
        </div>
    );
}
