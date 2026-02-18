package com.luis.cafeteros.service;

import com.luis.cafeteros.dto.CaficultorDTO;
import com.luis.cafeteros.model.Caficultor;
import com.luis.cafeteros.repository.CaficultorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CaficultorService {

    private final CaficultorRepository caficultorRepository;

    public Page<CaficultorDTO> findAll(Pageable pageable) {
        return caficultorRepository.findAll(pageable).map(this::convertToDTO);
    }

    public CaficultorDTO findById(Long id) {
        return convertToDTO(caficultorRepository.findById(id).orElseThrow());
    }

    public CaficultorDTO create(CaficultorDTO dto) {
        Caficultor caficultor = Caficultor.builder()
                .nombre(dto.getNombre())
                .cedula(dto.getCedula())
                .telefono(dto.getTelefono())
                .email(dto.getEmail())
                .build();
        return convertToDTO(caficultorRepository.save(caficultor));
    }

    public CaficultorDTO update(Long id, CaficultorDTO dto) {
        Caficultor caficultor = caficultorRepository.findById(id).orElseThrow();
        caficultor.setNombre(dto.getNombre());
        caficultor.setCedula(dto.getCedula());
        caficultor.setTelefono(dto.getTelefono());
        caficultor.setEmail(dto.getEmail());
        return convertToDTO(caficultorRepository.save(caficultor));
    }

    public void delete(Long id) {
        caficultorRepository.deleteById(id);
    }

    private CaficultorDTO convertToDTO(Caficultor caficultor) {
        return CaficultorDTO.builder()
                .id(caficultor.getId())
                .nombre(caficultor.getNombre())
                .cedula(caficultor.getCedula())
                .telefono(caficultor.getTelefono())
                .email(caficultor.getEmail())
                .build();
    }
}
