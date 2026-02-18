package com.luis.cafeteros.service;

import com.luis.cafeteros.dto.InventarioCafeDTO;
import com.luis.cafeteros.model.InventarioCafe;
import com.luis.cafeteros.repository.InventarioCafeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class InventarioCafeService {

    private final InventarioCafeRepository inventarioCafeRepository;

    public Page<InventarioCafeDTO> findAll(Pageable pageable) {
        return inventarioCafeRepository.findAll(pageable).map(this::convertToDTO);
    }

    public InventarioCafeDTO findBySede(Long sedeId) {
        return inventarioCafeRepository.findBySedeId(sedeId)
                .map(this::convertToDTO)
                .orElseThrow();
    }

    private InventarioCafeDTO convertToDTO(InventarioCafe inventario) {
        return InventarioCafeDTO.builder()
                .id(inventario.getId())
                .sedeId(inventario.getSede().getId())
                .sedeNombre(inventario.getSede().getNombre())
                .kilosDisponibles(inventario.getKilosDisponibles())
                .ultimaActualizacion(inventario.getUltimaActualizacion())
                .build();
    }
}
