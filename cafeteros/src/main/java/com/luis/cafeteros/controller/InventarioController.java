package com.luis.cafeteros.controller;

import com.luis.cafeteros.dto.InventarioCafeDTO;
import com.luis.cafeteros.service.InventarioCafeService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/inventario")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class InventarioController {

    private final InventarioCafeService inventarioCafeService;

    @GetMapping
    public ResponseEntity<Page<InventarioCafeDTO>> getAll(Pageable pageable) {
        return ResponseEntity.ok(inventarioCafeService.findAll(pageable));
    }

    @GetMapping("/sede/{sedeId}")
    public ResponseEntity<InventarioCafeDTO> getBySede(@PathVariable Long sedeId) {
        return ResponseEntity.ok(inventarioCafeService.findBySede(sedeId));
    }
}
