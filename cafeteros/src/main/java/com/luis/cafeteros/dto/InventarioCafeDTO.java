package com.luis.cafeteros.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class InventarioCafeDTO {
    private Long id;
    private Long sedeId;
    private String sedeNombre;
    private Double kilosDisponibles;
    private LocalDateTime ultimaActualizacion;
}
