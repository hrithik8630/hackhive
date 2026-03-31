import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

export const specialtyService = {
    getAllSpecialties: () => apiClient.get('/specialties'),
    getSpecialtyById: (id) => apiClient.get(`/specialties/${id}`),
    createSpecialty: (data) => apiClient.post('/specialties', data),
    updateSpecialty: (id, data) => apiClient.put(`/specialties/${id}`, data),
    deleteSpecialty: (id) => apiClient.delete(`/specialties/${id}`)
};

export const doctorService = {
    getAllDoctors: () => apiClient.get('/doctors'),
    getDoctorById: (id) => apiClient.get(`/doctors/${id}`),
    getDoctorsBySpecialty: (specialtyId) => apiClient.get(`/doctors/specialty/${specialtyId}`),
    getDoctorsByMode: (mode) => apiClient.get(`/doctors/mode/${mode}`),
    getDoctorsBySpecialtyAndMode: (specialtyId, mode) => apiClient.get(`/doctors/specialty/${specialtyId}/mode/${mode}`),
    createDoctor: (data) => apiClient.post('/doctors', data),
    updateDoctor: (id, data) => apiClient.put(`/doctors/${id}`, data),
    deleteDoctor: (id) => apiClient.delete(`/doctors/${id}`)
};

export const appointmentService = {
    getAllAppointments: () => apiClient.get('/appointments'),
    getAppointmentById: (id) => apiClient.get(`/appointments/${id}`),
    getAppointmentsByPatientEmail: (email) => apiClient.get(`/appointments/patient/${email}`),
    getAppointmentsByStatus: (status) => apiClient.get(`/appointments/status/${status}`),
    createAppointment: (data) => apiClient.post('/appointments', data),
    updateAppointment: (id, data) => apiClient.put(`/appointments/${id}`, data),
    updateAppointmentStatus: (id, status) => apiClient.patch(`/appointments/${id}/status/${status}`),
    deleteAppointment: (id) => apiClient.delete(`/appointments/${id}`)
};

export default apiClient;
