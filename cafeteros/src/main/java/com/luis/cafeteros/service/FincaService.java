package com.luis.cafeteros.service;

import com.luis.cafeteros.dto.FincaDTO;
import com.luis.cafeteros.model.Caficultor;
import com.luis.cafeteros.model.Finca;
import com.luis.cafeteros.repository.CaficultorRepository;
import com.luis.cafeteros.repository.FincaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class FincaService {

    private final FincaRepository fincaRepository;
    private final CaficultorRepository caficultorRepository;

    public Page<FincaDTO> findAll(Pageable pageable) {
        return fincaRepository.findAll(pageable).map(this::convertToDTO);
    }

    public Page<FincaDTO> findByCaficultor(Long caficultorId, Pageable pageable) {
        return fincaRepository.findByCaficultorId(caficultorId, pageable).map(this::convertToDTO);
    }

    public FincaDTO findById(Long id) {
        return convertToDTO(fincaRepository.findById(id).orElseThrow());
    }

    public FincaDTO create(FincaDTO dto) {
        Caficultor caficultor = caficultorRepository.findById(dto.getCaficultorId()).orElseThrow();
        Finca finca = Finca.builder()
                .nombre(dto.getNombre())
                .vereda(dto.getVereda())
                .municipio(dto.getMunicipio())
                .altitud(dto.getAltitud())
                .caficultor(caficultor)
                .build();
        return convertToDTO(fincaRepository.save(finca));
    }

    public FincaDTO update(Long id, FincaDTO dto) {
        Finca finca = fincaRepository.findById(id).orElseThrow();
        Caficultor caficultor = caficultorRepository.findById(dto.getCaficultorId()).orElseThrow();
        finca.setNombre(dto.getNombre());
        finca.setVereda(dto.getVereda());
        finca.setMunicipio(dto.getMunicipio());
        finca.setAltitud(dto.getAltitud());
        finca.setCaficultor(caficultor);
        return convertToDTO(fincaRepository.save(finca));
    }

    public void delete(Long id) {
        fincaRepository.deleteById(id);
    }

    private FincaDTO convertToDTO(Finca finca) {
        return FincaDTO.builder()
                .id(finca.getId())
                .nombre(finca.getNombre())
                .vereda(finca.getVereda())
                .municipio(finca.getMunicipio())
                .altitud(finca.getAltitud())
                .caficultorId(finca.getCaficultor().getId())
                .caficultorNombre(finca.getCaficultor().getNombre())
                .build();
    }
}
