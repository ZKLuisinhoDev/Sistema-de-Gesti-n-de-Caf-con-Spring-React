package com.luis.cafeteros.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "caficultores")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Caficultor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nombre;

    @Column(unique = true, nullable = false)
    private String cedula;

    private String telefono;

    private String email;
}
