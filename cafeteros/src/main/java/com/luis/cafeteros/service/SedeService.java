package com.luis.cafeteros.service;

import com.luis.cafeteros.dto.SedeDTO;
import com.luis.cafeteros.model.Sede;
import com.luis.cafeteros.repository.SedeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SedeService {

    private final SedeRepository sedeRepository;

    public Page<SedeDTO> findAll(Pageable pageable) {
        return sedeRepository.findAll(pageable).map(this::convertToDTO);
    }

    public SedeDTO findById(Long id) {
        return convertToDTO(sedeRepository.findById(id).orElseThrow());
    }

    public SedeDTO create(SedeDTO dto) {
        Sede sede = Sede.builder()
                .nombre(dto.getNombre())
                .ciudad(dto.getCiudad())
                .direccion(dto.getDireccion())
                .build();
        return convertToDTO(sedeRepository.save(sede));
    }

    public SedeDTO update(Long id, SedeDTO dto) {
        Sede sede = sedeRepository.findById(id).orElseThrow();
        sede.setNombre(dto.getNombre());
        sede.setCiudad(dto.getCiudad());
        sede.setDireccion(dto.getDireccion());
        return convertToDTO(sedeRepository.save(sede));
    }

    public void delete(Long id) {
        sedeRepository.deleteById(id);
    }

    private SedeDTO convertToDTO(Sede sede) {
        return SedeDTO.builder()
                .id(sede.getId())
                .nombre(sede.getNombre())
                .ciudad(sede.getCiudad())
                .direccion(sede.getDireccion())
                .build();
    }
}
