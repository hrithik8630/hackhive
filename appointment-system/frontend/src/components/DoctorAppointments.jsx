import React, { useEffect, useMemo, useState } from 'react';
import { appointmentService } from '../services/ApiService';
import './DoctorAppointments.css';

export default function DoctorAppointments({ doctor }) {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const loadAppointments = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await appointmentService.getAllAppointments();
            setAppointments(response.data || []);
        } catch (err) {
            setError('Unable to load appointments.');
            setAppointments([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAppointments();
    }, []);

    const doctorAppointments = useMemo(() => {
        return appointments.filter(
            (appointment) => String(appointment?.doctor?.id) === String(doctor?.id)
        );
    }, [appointments, doctor]);

    return (
        <div className="doctor-appt-wrap">
            <header className="doctor-appt-header">
                <h2>Doctor Dashboard</h2>
                <p>
                    Logged in as <strong>{doctor?.name}</strong>
                </p>
                <button type="button" onClick={loadAppointments}>
                    Refresh
                </button>
            </header>

            {loading && <p>Loading appointments...</p>}
            {error && <p className="error-text">{error}</p>}

            {!loading && !error && doctorAppointments.length === 0 && (
                <div className="empty-state">No patients have booked with you yet.</div>
            )}

            <div className="doctor-appt-list">
                {doctorAppointments.map((appointment) => (
                    <div key={appointment.id} className="doctor-appt-card">
                        <h3>{appointment.patientName}</h3>
                        <p><strong>Patient Email:</strong> {appointment.patientEmail}</p>
                        <p><strong>Patient Phone:</strong> {appointment.patientPhone}</p>
                        <p><strong>Specialty:</strong> {appointment.specialty?.name}</p>
                        <p><strong>Mode:</strong> {appointment.mode}</p>
                        <p>
                            <strong>Appointment Time:</strong>{' '}
                            {new Date(appointment.appointmentDateTime).toLocaleString()}
                        </p>
                        <p><strong>Status:</strong> {appointment.status}</p>
                        {appointment.notes && <p><strong>Notes:</strong> {appointment.notes}</p>}
                    </div>
                ))}
            </div>
        </div>
    );
}
