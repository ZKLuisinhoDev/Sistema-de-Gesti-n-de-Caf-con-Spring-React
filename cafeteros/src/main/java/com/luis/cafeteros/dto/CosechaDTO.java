package com.luis.cafeteros.dto;

import com.luis.cafeteros.model.Calidad;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class CosechaDTO {
    private Long id;
    @NotNull(message = "Fecha es requerida")
    private LocalDate fecha;
    @Positive(message = "Kilos recolectados debe ser positivo")
    private Double kilosRecolectados;
    @NotNull(message = "Calidad es requerida")
    private Calidad calidad;
    @NotNull(message = "Lote ID es requerido")
    private Long loteId;
    private String loteNombre;
}
