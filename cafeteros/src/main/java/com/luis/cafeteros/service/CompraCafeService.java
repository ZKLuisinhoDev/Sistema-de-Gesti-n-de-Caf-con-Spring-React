package com.luis.cafeteros.service;

import com.luis.cafeteros.dto.CompraCafeDTO;
import com.luis.cafeteros.model.*;
import com.luis.cafeteros.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CompraCafeService {

    private final CompraCafeRepository compraCafeRepository;
    private final SedeRepository sedeRepository;
    private final CaficultorRepository caficultorRepository;
    private final InventarioCafeRepository inventarioCafeRepository;

    public Page<CompraCafeDTO> findAll(Pageable pageable) {
        return compraCafeRepository.findAll(pageable).map(this::convertToDTO);
    }

    public Page<CompraCafeDTO> findBySede(Long sedeId, Pageable pageable) {
        return compraCafeRepository.findBySedeId(sedeId, pageable).map(this::convertToDTO);
    }

    public Page<CompraCafeDTO> findByCaficultor(Long caficultorId, Pageable pageable) {
        return compraCafeRepository.findByCaficultorId(caficultorId, pageable).map(this::convertToDTO);
    }

    public CompraCafeDTO findById(Long id) {
        return convertToDTO(compraCafeRepository.findById(id).orElseThrow());
    }

    @Transactional
    public CompraCafeDTO create(CompraCafeDTO dto) {
        Sede sede = sedeRepository.findById(dto.getSedeId()).orElseThrow();
        Caficultor caficultor = caficultorRepository.findById(dto.getCaficultorId()).orElseThrow();

        Double total = dto.getKilos() * dto.getPrecioPorKilo();

        CompraCafe compra = CompraCafe.builder()
                .fecha(dto.getFecha())
                .kilos(dto.getKilos())
                .precioPorKilo(dto.getPrecioPorKilo())
                .total(total)
                .calidad(dto.getCalidad())
                .sede(sede)
                .caficultor(caficultor)
                .build();

        CompraCafe savedCompra = compraCafeRepository.save(compra);

        // Update Inventory
        updateInventory(sede, dto.getKilos());

        return convertToDTO(savedCompra);
    }

    private void updateInventory(Sede sede, Double kilos) {
        InventarioCafe inventario = inventarioCafeRepository.findBySedeId(sede.getId())
                .orElse(InventarioCafe.builder()
                        .sede(sede)
                        .kilosDisponibles(0.0)
                        .build());

        inventario.setKilosDisponibles(inventario.getKilosDisponibles() + kilos);
        inventarioCafeRepository.save(inventario);
    }

    @Transactional
    public void delete(Long id) {
        CompraCafe compra = compraCafeRepository.findById(id).orElseThrow();
        // Reverse inventory update
        updateInventory(compra.getSede(), -compra.getKilos());
        compraCafeRepository.deleteById(id);
    }

    private CompraCafeDTO convertToDTO(CompraCafe compra) {
        return CompraCafeDTO.builder()
                .id(compra.getId())
                .fecha(compra.getFecha())
                .kilos(compra.getKilos())
                .precioPorKilo(compra.getPrecioPorKilo())
                .total(compra.getTotal())
                .calidad(compra.getCalidad())
                .sedeId(compra.getSede().getId())
                .sedeNombre(compra.getSede().getNombre())
                .caficultorId(compra.getCaficultor().getId())
                .caficultorNombre(compra.getCaficultor().getNombre())
                .build();
    }
}
