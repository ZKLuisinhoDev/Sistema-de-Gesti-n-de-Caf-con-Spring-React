package com.luis.cafeteros.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "fincas")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Finca {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nombre;

    private String vereda;
    private String municipio;
    private Double altitud;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "caficultor_id", nullable = false)
    private Caficultor caficultor;
}
