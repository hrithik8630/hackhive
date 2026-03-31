package com.appointment.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "doctors")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Doctor {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private String email;
    
    @Column(nullable = false)
    private String phone;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "specialty_id", nullable = false)
    private Specialty specialty;
    
    @Column(nullable = false)
    private String mode; // ONLINE, OFFLINE, BOTH
    
    @Column(nullable = false)
    private String qualification;
    
    private String videoLink; // For online consultations
    
    private String clinicAddress; // For offline consultations
    
    @Column(columnDefinition = "BOOLEAN DEFAULT true")
    private Boolean isAvailable = true;
}
