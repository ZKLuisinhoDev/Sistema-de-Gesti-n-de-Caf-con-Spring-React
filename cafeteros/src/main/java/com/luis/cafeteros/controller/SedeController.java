package com.luis.cafeteros.controller;

import com.luis.cafeteros.dto.SedeDTO;
import com.luis.cafeteros.service.SedeService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/sedes")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class SedeController {

    private final SedeService sedeService;

    @GetMapping
    public ResponseEntity<Page<SedeDTO>> getAll(Pageable pageable) {
        return ResponseEntity.ok(sedeService.findAll(pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<SedeDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(sedeService.findById(id));
    }

    @PostMapping
    public ResponseEntity<SedeDTO> create(@Valid @RequestBody SedeDTO dto) {
        return ResponseEntity.ok(sedeService.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SedeDTO> update(@PathVariable Long id, @Valid @RequestBody SedeDTO dto) {
        return ResponseEntity.ok(sedeService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        sedeService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
