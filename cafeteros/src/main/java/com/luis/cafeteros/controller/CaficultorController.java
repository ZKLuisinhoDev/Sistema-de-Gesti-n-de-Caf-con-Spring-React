package com.luis.cafeteros.controller;

import com.luis.cafeteros.dto.CaficultorDTO;
import com.luis.cafeteros.service.CaficultorService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/caficultores")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class CaficultorController {

    private final CaficultorService caficultorService;

    @GetMapping
    public ResponseEntity<Page<CaficultorDTO>> getAll(Pageable pageable) {
        return ResponseEntity.ok(caficultorService.findAll(pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<CaficultorDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(caficultorService.findById(id));
    }

    @PostMapping
    public ResponseEntity<CaficultorDTO> create(@Valid @RequestBody CaficultorDTO dto) {
        return ResponseEntity.ok(caficultorService.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CaficultorDTO> update(@PathVariable Long id, @Valid @RequestBody CaficultorDTO dto) {
        return ResponseEntity.ok(caficultorService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        caficultorService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
