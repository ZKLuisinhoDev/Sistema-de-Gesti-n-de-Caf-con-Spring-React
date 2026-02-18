package com.luis.cafeteros.controller;

import com.luis.cafeteros.dto.CosechaDTO;
import com.luis.cafeteros.service.CosechaService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cosechas")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class CosechaController {

    private final CosechaService cosechaService;

    @GetMapping
    public ResponseEntity<Page<CosechaDTO>> getAll(Pageable pageable) {
        return ResponseEntity.ok(cosechaService.findAll(pageable));
    }

    @GetMapping("/lote/{loteId}")
    public ResponseEntity<Page<CosechaDTO>> getByLote(@PathVariable Long loteId, Pageable pageable) {
        return ResponseEntity.ok(cosechaService.findByLote(loteId, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<CosechaDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(cosechaService.findById(id));
    }

    @PostMapping
    public ResponseEntity<CosechaDTO> create(@Valid @RequestBody CosechaDTO dto) {
        return ResponseEntity.ok(cosechaService.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CosechaDTO> update(@PathVariable Long id, @Valid @RequestBody CosechaDTO dto) {
        return ResponseEntity.ok(cosechaService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        cosechaService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
