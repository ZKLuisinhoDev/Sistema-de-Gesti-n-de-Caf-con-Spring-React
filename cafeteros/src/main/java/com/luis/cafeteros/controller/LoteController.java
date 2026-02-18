package com.luis.cafeteros.controller;

import com.luis.cafeteros.dto.LoteDTO;
import com.luis.cafeteros.service.LoteService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/lotes")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class LoteController {

    private final LoteService loteService;

    @GetMapping
    public ResponseEntity<Page<LoteDTO>> getAll(Pageable pageable) {
        return ResponseEntity.ok(loteService.findAll(pageable));
    }

    @GetMapping("/finca/{fincaId}")
    public ResponseEntity<Page<LoteDTO>> getByFinca(@PathVariable Long fincaId, Pageable pageable) {
        return ResponseEntity.ok(loteService.findByFinca(fincaId, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<LoteDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(loteService.findById(id));
    }

    @PostMapping
    public ResponseEntity<LoteDTO> create(@Valid @RequestBody LoteDTO dto) {
        return ResponseEntity.ok(loteService.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<LoteDTO> update(@PathVariable Long id, @Valid @RequestBody LoteDTO dto) {
        return ResponseEntity.ok(loteService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        loteService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
