import React, { useState, useEffect } from 'react';
import { appointmentService } from '../services/ApiService';
import './MyAppointments.css';

export default function MyAppointments({ defaultEmail = '', hideSearch = false }) {
    const [email, setEmail] = useState(defaultEmail);
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    useEffect(() => {
        if (defaultEmail) {
            setEmail(defaultEmail);
        }
    }, [defaultEmail]);

    useEffect(() => {
        if (hideSearch && defaultEmail) {
            handleSearchByEmail(defaultEmail);
        }
    }, [hideSearch, defaultEmail]);

    const handleSearchByEmail = async (targetEmail) => {
        if (!targetEmail) {
            return;
        }

        setLoading(true);
        setSearched(true);
        try {
            const response = await appointmentService.getAppointmentsByPatientEmail(targetEmail);
            setAppointments(response.data);
        } catch (error) {
            console.error('Error fetching appointments:', error);
            setAppointments([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async () => {
        if (!email) {
            alert('Please enter your email');
            return;
        }

        handleSearchByEmail(email);
    };

    const handleStatusUpdate = async (appointmentId, newStatus) => {
        try {
            await appointmentService.updateAppointmentStatus(appointmentId, newStatus);
            handleSearch(); // Refresh the list
        } catch (error) {
            console.error('Error updating appointment:', error);
        }
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'CONFIRMED': return '#4CAF50';
            case 'COMPLETED': return '#2196F3';
            case 'CANCELLED': return '#f44336';
            case 'NO_SHOW': return '#FF9800';
            default: return '#999';
        }
    };

    return (
        <div className="my-appointments-container">
            <h1>My Appointments</h1>

            {!hideSearch && (
                <div className="search-section">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <button onClick={handleSearch} className="search-btn">Search</button>
                </div>
            )}

            {loading && <p>Loading...</p>}

            {searched && appointments.length === 0 && !loading && (
                <p>No appointments found</p>
            )}

            <div className="appointments-list">
                {appointments.map(appointment => (
                    <div key={appointment.id} className="appointment-item">
                        <div className="appointment-header">
                            <h3>{appointment.doctor.name}</h3>
                            <span 
                                className="status-badge" 
                                style={{ backgroundColor: getStatusColor(appointment.status) }}
                            >
                                {appointment.status}
                            </span>
                        </div>
                        <p><strong>Specialty:</strong> {appointment.specialty.name}</p>
                        <p><strong>Date & Time:</strong> {new Date(appointment.appointmentDateTime).toLocaleString()}</p>
                        <p><strong>Mode:</strong> {appointment.mode === 'ONLINE' ? 'Online (Teleconsultation)' : 'Offline (In-Clinic)'}</p>
                        <p><strong>Doctor Phone:</strong> {appointment.doctor.phone}</p>
                        <p><strong>Doctor Email:</strong> {appointment.doctor.email}</p>
                        {appointment.notes && <p><strong>Notes:</strong> {appointment.notes}</p>}

                        <div className="action-buttons">
                            {appointment.status === 'CONFIRMED' && (
                                <>
                                    <button 
                                        className="btn cancel"
                                        onClick={() => handleStatusUpdate(appointment.id, 'CANCELLED')}
                                    >
                                        Cancel
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
