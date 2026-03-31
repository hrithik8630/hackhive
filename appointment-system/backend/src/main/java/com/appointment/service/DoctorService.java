package com.appointment.service;

import com.appointment.model.Doctor;
import com.appointment.model.Specialty;
import com.appointment.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class DoctorService {
    
    @Autowired
    private DoctorRepository doctorRepository;
    
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }
    
    public Optional<Doctor> getDoctorById(Long id) {
        return doctorRepository.findById(id);
    }
    
    public List<Doctor> getDoctorsBySpecialty(Specialty specialty) {
        return doctorRepository.findBySpecialty(specialty);
    }
    
    public List<Doctor> getDoctorsByMode(String mode) {
        return doctorRepository.findByMode(mode);
    }
    
    public List<Doctor> getDoctorsBySpecialtyAndMode(Specialty specialty, String mode) {
        return doctorRepository.findBySpecialtyAndMode(specialty, mode);
    }
    
    public Doctor createDoctor(Doctor doctor) {
        return doctorRepository.save(doctor);
    }
    
    public Doctor updateDoctor(Long id, Doctor doctor) {
        return doctorRepository.findById(id).map(existing -> {
            existing.setName(doctor.getName());
            existing.setEmail(doctor.getEmail());
            existing.setPhone(doctor.getPhone());
            existing.setSpecialty(doctor.getSpecialty());
            existing.setMode(doctor.getMode());
            existing.setQualification(doctor.getQualification());
            existing.setVideoLink(doctor.getVideoLink());
            existing.setClinicAddress(doctor.getClinicAddress());
            existing.setIsAvailable(doctor.getIsAvailable());
            return doctorRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Doctor not found"));
    }
    
    public void deleteDoctor(Long id) {
        doctorRepository.deleteById(id);
    }
}
