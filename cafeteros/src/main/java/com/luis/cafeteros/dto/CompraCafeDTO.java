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
public class CompraCafeDTO {
    private Long id;
    @NotNull(message = "Fecha es requerida")
    private LocalDate fecha;
    @Positive(message = "Kilos debe ser positivo")
    private Double kilos;
    @Positive(message = "Precio por kilo debe ser positivo")
    private Double precioPorKilo;
    private Double total;
    @NotNull(message = "Calidad es requerida")
    private Calidad calidad;
    @NotNull(message = "Sede ID es requerido")
    private Long sedeId;
    private String sedeNombre;
    @NotNull(message = "Caficultor ID es requerido")
    private Long caficultorId;
    private String caficultorNombre;
}
