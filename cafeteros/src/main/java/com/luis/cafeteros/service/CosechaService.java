package com.luis.cafeteros.service;

import com.luis.cafeteros.dto.CosechaDTO;
import com.luis.cafeteros.model.Cosecha;
import com.luis.cafeteros.model.Lote;
import com.luis.cafeteros.repository.CosechaRepository;
import com.luis.cafeteros.repository.LoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CosechaService {

    private final CosechaRepository cosechaRepository;
    private final LoteRepository loteRepository;

    public Page<CosechaDTO> findAll(Pageable pageable) {
        return cosechaRepository.findAll(pageable).map(this::convertToDTO);
    }

    public Page<CosechaDTO> findByLote(Long loteId, Pageable pageable) {
        return cosechaRepository.findByLoteId(loteId, pageable).map(this::convertToDTO);
    }

    public CosechaDTO findById(Long id) {
        return convertToDTO(cosechaRepository.findById(id).orElseThrow());
    }

    public CosechaDTO create(CosechaDTO dto) {
        Lote lote = loteRepository.findById(dto.getLoteId()).orElseThrow();
        Cosecha cosecha = Cosecha.builder()
                .fecha(dto.getFecha())
                .kilosRecolectados(dto.getKilosRecolectados())
                .calidad(dto.getCalidad())
                .lote(lote)
                .build();
        return convertToDTO(cosechaRepository.save(cosecha));
    }

    public CosechaDTO update(Long id, CosechaDTO dto) {
        Cosecha cosecha = cosechaRepository.findById(id).orElseThrow();
        Lote lote = loteRepository.findById(dto.getLoteId()).orElseThrow();
        cosecha.setFecha(dto.getFecha());
        cosecha.setKilosRecolectados(dto.getKilosRecolectados());
        cosecha.setCalidad(dto.getCalidad());
        cosecha.setLote(lote);
        return convertToDTO(cosechaRepository.save(cosecha));
    }

    public void delete(Long id) {
        cosechaRepository.deleteById(id);
    }

    private CosechaDTO convertToDTO(Cosecha cosecha) {
        return CosechaDTO.builder()
                .id(cosecha.getId())
                .fecha(cosecha.getFecha())
                .kilosRecolectados(cosecha.getKilosRecolectados())
                .calidad(cosecha.getCalidad())
                .loteId(cosecha.getLote().getId())
                .loteNombre(cosecha.getLote().getNombre())
                .build();
    }
}
