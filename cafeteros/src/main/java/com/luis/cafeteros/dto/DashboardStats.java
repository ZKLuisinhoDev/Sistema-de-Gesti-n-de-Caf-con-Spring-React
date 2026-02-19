package com.luis.cafeteros.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardStats {
    private long totalSedes;
    private long totalCaficultores;
    private long totalFincas;
    private double totalKilosComprados;
    private double inversionTotal;
    private long totalLotes;
}
