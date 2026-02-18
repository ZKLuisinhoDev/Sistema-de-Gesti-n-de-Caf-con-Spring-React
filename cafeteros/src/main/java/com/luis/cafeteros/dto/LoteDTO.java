package com.luis.cafeteros.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class LoteDTO {
    private Long id;
    @NotBlank(message = "Nombre es requerido")
    private String nombre;
    @Positive(message = "Área debe ser positiva")
    private Double areaHectareas;
    private String variedad;
    @NotNull(message = "Finca ID es requerido")
    private Long fincaId;
    private String fincaNombre;
}
