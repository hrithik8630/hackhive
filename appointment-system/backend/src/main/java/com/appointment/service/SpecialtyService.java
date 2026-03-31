package com.appointment.service;

import com.appointment.model.Specialty;
import com.appointment.repository.SpecialtyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class SpecialtyService {
    
    @Autowired
    private SpecialtyRepository specialtyRepository;
    
    public List<Specialty> getAllSpecialties() {
        return specialtyRepository.findAll();
    }
    
    public Optional<Specialty> getSpecialtyById(Long id) {
        return specialtyRepository.findById(id);
    }
    
    public Specialty createSpecialty(Specialty specialty) {
        return specialtyRepository.save(specialty);
    }
    
    public Specialty updateSpecialty(Long id, Specialty specialty) {
        return specialtyRepository.findById(id).map(existing -> {
            existing.setName(specialty.getName());
            existing.setDescription(specialty.getDescription());
            return specialtyRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Specialty not found"));
    }
    
    public void deleteSpecialty(Long id) {
        specialtyRepository.deleteById(id);
    }
}
