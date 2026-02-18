package com.luis.cafeteros.controller;

import com.luis.cafeteros.dto.FincaDTO;
import com.luis.cafeteros.service.FincaService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/fincas")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class FincaController {

    private final FincaService fincaService;

    @GetMapping
    public ResponseEntity<Page<FincaDTO>> getAll(Pageable pageable) {
        return ResponseEntity.ok(fincaService.findAll(pageable));
    }

    @GetMapping("/caficultor/{caficultorId}")
    public ResponseEntity<Page<FincaDTO>> getByCaficultor(@PathVariable Long caficultorId, Pageable pageable) {
        return ResponseEntity.ok(fincaService.findByCaficultor(caficultorId, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<FincaDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(fincaService.findById(id));
    }

    @PostMapping
    public ResponseEntity<FincaDTO> create(@Valid @RequestBody FincaDTO dto) {
        return ResponseEntity.ok(fincaService.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<FincaDTO> update(@PathVariable Long id, @Valid @RequestBody FincaDTO dto) {
        return ResponseEntity.ok(fincaService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        fincaService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
