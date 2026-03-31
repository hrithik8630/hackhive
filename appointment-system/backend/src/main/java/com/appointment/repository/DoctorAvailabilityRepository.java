package com.appointment.repository;

import com.appointment.model.DoctorAvailability;
import com.appointment.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface DoctorAvailabilityRepository extends JpaRepository<DoctorAvailability, Long> {
    List<DoctorAvailability> findByDoctor(Doctor doctor);
    List<DoctorAvailability> findByDoctorAndAvailableDate(Doctor doctor, LocalDate date);
    List<DoctorAvailability> findByAvailableDateAndBookedSlotsLessThan(LocalDate date, Integer maxSlots);
}
