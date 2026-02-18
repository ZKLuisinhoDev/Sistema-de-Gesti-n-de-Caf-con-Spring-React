package com.luis.cafeteros.service;

import com.luis.cafeteros.dto.LoteDTO;
import com.luis.cafeteros.model.Finca;
import com.luis.cafeteros.model.Lote;
import com.luis.cafeteros.repository.FincaRepository;
import com.luis.cafeteros.repository.LoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LoteService {

    private final LoteRepository loteRepository;
    private final FincaRepository fincaRepository;

    public Page<LoteDTO> findAll(Pageable pageable) {
        return loteRepository.findAll(pageable).map(this::convertToDTO);
    }

    public Page<LoteDTO> findByFinca(Long fincaId, Pageable pageable) {
        return loteRepository.findByFincaId(fincaId, pageable).map(this::convertToDTO);
    }

    public LoteDTO findById(Long id) {
        return convertToDTO(loteRepository.findById(id).orElseThrow());
    }

    public LoteDTO create(LoteDTO dto) {
        Finca finca = fincaRepository.findById(dto.getFincaId()).orElseThrow();
        Lote lote = Lote.builder()
                .nombre(dto.getNombre())
                .areaHectareas(dto.getAreaHectareas())
                .variedad(dto.getVariedad())
                .finca(finca)
                .build();
        return convertToDTO(loteRepository.save(lote));
    }

    public LoteDTO update(Long id, LoteDTO dto) {
        Lote lote = loteRepository.findById(id).orElseThrow();
        Finca finca = fincaRepository.findById(dto.getFincaId()).orElseThrow();
        lote.setNombre(dto.getNombre());
        lote.setAreaHectareas(dto.getAreaHectareas());
        lote.setVariedad(dto.getVariedad());
        lote.setFinca(finca);
        return convertToDTO(loteRepository.save(lote));
    }

    public void delete(Long id) {
        loteRepository.deleteById(id);
    }

    private LoteDTO convertToDTO(Lote lote) {
        return LoteDTO.builder()
                .id(lote.getId())
                .nombre(lote.getNombre())
                .areaHectareas(lote.getAreaHectareas())
                .variedad(lote.getVariedad())
                .fincaId(lote.getFinca().getId())
                .fincaNombre(lote.getFinca().getNombre())
                .build();
    }
}
