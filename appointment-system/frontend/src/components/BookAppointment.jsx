import React, { useState, useEffect } from 'react';
import { appointmentService, doctorService, specialtyService } from '../services/ApiService';
import MyAppointments from './MyAppointments';
import './BookAppointment.css';

export default function BookAppointment({ patient }) {
    const [formData, setFormData] = useState({
        patientName: patient?.name || '',
        patientEmail: patient?.email || '',
        patientPhone: '',
        doctorId: '',
        specialtyId: '',
        appointmentDateTime: '',
        mode: 'ONLINE',
        notes: ''
    });

    const [specialties, setSpecialties] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        loadSpecialties();
    }, []);

    useEffect(() => {
        if (patient) {
            setFormData((prev) => ({
                ...prev,
                patientName: patient.name || '',
                patientEmail: patient.email || ''
            }));
        }
    }, [patient]);

    const loadSpecialties = async () => {
        try {
            const response = await specialtyService.getAllSpecialties();
            setSpecialties(response.data);
        } catch (error) {
            console.error('Error loading specialties:', error);
        }
    };

    const handleSpecialtyChange = async (e) => {
        const specialtyId = e.target.value;
        setFormData({ ...formData, specialtyId, doctorId: '' });

        if (specialtyId) {
            try {
                const response = await doctorService.getDoctorsBySpecialty(specialtyId);
                setDoctors(response.data);
            } catch (error) {
                console.error('Error loading doctors:', error);
            }
        } else {
            setDoctors([]);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (!formData.patientName || !formData.patientEmail || !formData.patientPhone || 
            !formData.doctorId || !formData.appointmentDateTime) {
            setError('Please fill all required fields');
            return;
        }

        try {
            const doctor = doctors.find(d => d.id == formData.doctorId);
            const appointmentData = {
                patientName: formData.patientName,
                patientEmail: formData.patientEmail,
                patientPhone: formData.patientPhone,
                doctor: doctor,
                specialty: doctor.specialty,
                appointmentDateTime: formData.appointmentDateTime,
                mode: formData.mode,
                notes: formData.notes,
                status: 'CONFIRMED'
            };

            await appointmentService.createAppointment(appointmentData);
            setMessage('Appointment booked successfully!');
            setFormData({
                patientName: '',
                patientEmail: '',
                patientPhone: '',
                doctorId: '',
                specialtyId: '',
                appointmentDateTime: '',
                mode: 'ONLINE',
                notes: ''
            });
            setTimeout(() => setMessage(''), 5000);
        } catch (error) {
            setError('Error booking appointment. Please try again.');
            console.error('Error:', error);
        }
    };

    return (
        <div className="book-appointment-container">
            <h1>Book an Appointment</h1>

            {message && <div className="message success">{message}</div>}
            {error && <div className="message error">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Full Name *</label>
                    <input
                        type="text"
                        name="patientName"
                        value={formData.patientName}
                        onChange={handleChange}
                        readOnly={!!patient}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Email *</label>
                    <input
                        type="email"
                        name="patientEmail"
                        value={formData.patientEmail}
                        onChange={handleChange}
                        readOnly={!!patient}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Phone *</label>
                    <input
                        type="tel"
                        name="patientPhone"
                        value={formData.patientPhone}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Specialty *</label>
                    <select value={formData.specialtyId} onChange={handleSpecialtyChange} required>
                        <option value="">Select Specialty</option>
                        {specialties.map(specialty => (
                            <option key={specialty.id} value={specialty.id}>
                                {specialty.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Doctor *</label>
                    <select name="doctorId" value={formData.doctorId} onChange={handleChange} required>
                        <option value="">Select Doctor</option>
                        {doctors.map(doctor => (
                            <option key={doctor.id} value={doctor.id}>
                                {doctor.name} - {doctor.qualification}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Appointment Mode *</label>
                    <select name="mode" value={formData.mode} onChange={handleChange} required>
                        <option value="ONLINE">Online (Teleconsultation)</option>
                        <option value="OFFLINE">Offline (In-Clinic)</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Date & Time *</label>
                    <input
                        type="datetime-local"
                        name="appointmentDateTime"
                        value={formData.appointmentDateTime}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Notes</label>
                    <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows="4"
                    ></textarea>
                </div>

                <button type="submit" className="submit-btn">Confirm Appointment</button>
            </form>

            <div className="patient-appt-section">
                <MyAppointments defaultEmail={patient?.email || ''} hideSearch={!!patient} />
            </div>
        </div>
    );
}
