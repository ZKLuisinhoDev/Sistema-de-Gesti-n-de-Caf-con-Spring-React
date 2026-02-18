package com.luis.cafeteros.controller;

import com.luis.cafeteros.dto.CompraCafeDTO;
import com.luis.cafeteros.service.CompraCafeService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/compras")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class CompraController {

    private final CompraCafeService compraCafeService;

    @GetMapping
    public ResponseEntity<Page<CompraCafeDTO>> getAll(Pageable pageable) {
        return ResponseEntity.ok(compraCafeService.findAll(pageable));
    }

    @GetMapping("/sede/{sedeId}")
    public ResponseEntity<Page<CompraCafeDTO>> getBySede(@PathVariable Long sedeId, Pageable pageable) {
        return ResponseEntity.ok(compraCafeService.findBySede(sedeId, pageable));
    }

    @GetMapping("/caficultor/{caficultorId}")
    public ResponseEntity<Page<CompraCafeDTO>> getByCaficultor(@PathVariable Long caficultorId, Pageable pageable) {
        return ResponseEntity.ok(compraCafeService.findByCaficultor(caficultorId, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<CompraCafeDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(compraCafeService.findById(id));
    }

    @PostMapping
    public ResponseEntity<CompraCafeDTO> create(@Valid @RequestBody CompraCafeDTO dto) {
        return ResponseEntity.ok(compraCafeService.create(dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        compraCafeService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
