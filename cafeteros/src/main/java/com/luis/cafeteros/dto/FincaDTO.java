package com.luis.cafeteros.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class FincaDTO {
    private Long id;
    @NotBlank(message = "Nombre es requerido")
    private String nombre;
    private String vereda;
    private String municipio;
    private Double altitud;
    @NotNull(message = "Caficultor ID es requerido")
    private Long caficultorId;
    private String caficultorNombre;
}
