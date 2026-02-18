package com.luis.cafeteros.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "cosechas")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Cosecha {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private LocalDate fecha;

    @Column(nullable = false)
    private Double kilosRecolectados;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Calidad calidad;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "lote_id", nullable = false)
    private Lote lote;
}
