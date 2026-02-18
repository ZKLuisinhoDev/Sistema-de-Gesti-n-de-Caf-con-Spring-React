package com.luis.cafeteros.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.UpdateTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "inventario_cafe")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InventarioCafe {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "sede_id", nullable = false, unique = true)
    private Sede sede;

    @Column(nullable = false)
    private Double kilosDisponibles;

    @UpdateTimestamp
    private LocalDateTime ultimaActualizacion;
}
