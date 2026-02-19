package com.luis.cafeteros.service;

import com.luis.cafeteros.dto.DashboardStats;
import com.luis.cafeteros.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final SedeRepository sedeRepository;
    private final CaficultorRepository caficultorRepository;
    private final FincaRepository fincaRepository;
    private final CompraCafeRepository compraRepository;
    private final LoteRepository loteRepository;

    public DashboardStats getStats() {
        return DashboardStats.builder()
                .totalSedes(sedeRepository.count())
                .totalCaficultores(caficultorRepository.count())
                .totalFincas(fincaRepository.count())
                .totalLotes(loteRepository.count())
                .totalKilosComprados(compraRepository.findAll().stream().mapToDouble(c -> c.getKilos()).sum())
                .inversionTotal(compraRepository.findAll().stream().mapToDouble(c -> c.getTotal()).sum())
                .build();
    }
}
