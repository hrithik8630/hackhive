package com.appointment.controller;

import com.appointment.model.Doctor;
import com.appointment.model.Specialty;
import com.appointment.service.DoctorService;
import com.appointment.service.SpecialtyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/doctors")
@CrossOrigin(origins = "http://localhost:3000")
public class DoctorController {
    
    @Autowired
    private DoctorService doctorService;
    
    @Autowired
    private SpecialtyService specialtyService;
    
    @GetMapping
    public ResponseEntity<List<Doctor>> getAllDoctors() {
        return ResponseEntity.ok(doctorService.getAllDoctors());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Doctor> getDoctorById(@PathVariable Long id) {
        return doctorService.getDoctorById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/specialty/{specialtyId}")
    public ResponseEntity<List<Doctor>> getDoctorsBySpecialty(@PathVariable Long specialtyId) {
        Specialty specialty = specialtyService.getSpecialtyById(specialtyId)
                .orElseThrow(() -> new RuntimeException("Specialty not found"));
        return ResponseEntity.ok(doctorService.getDoctorsBySpecialty(specialty));
    }
    
    @GetMapping("/mode/{mode}")
    public ResponseEntity<List<Doctor>> getDoctorsByMode(@PathVariable String mode) {
        return ResponseEntity.ok(doctorService.getDoctorsByMode(mode));
    }
    
    @GetMapping("/specialty/{specialtyId}/mode/{mode}")
    public ResponseEntity<List<Doctor>> getDoctorsBySpecialtyAndMode(@PathVariable Long specialtyId, @PathVariable String mode) {
        Specialty specialty = specialtyService.getSpecialtyById(specialtyId)
                .orElseThrow(() -> new RuntimeException("Specialty not found"));
        return ResponseEntity.ok(doctorService.getDoctorsBySpecialtyAndMode(specialty, mode));
    }
    
    @PostMapping
    public ResponseEntity<Doctor> createDoctor(@RequestBody Doctor doctor) {
        return ResponseEntity.ok(doctorService.createDoctor(doctor));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Doctor> updateDoctor(@PathVariable Long id, @RequestBody Doctor doctor) {
        return ResponseEntity.ok(doctorService.updateDoctor(id, doctor));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDoctor(@PathVariable Long id) {
        doctorService.deleteDoctor(id);
        return ResponseEntity.noContent().build();
    }
}
