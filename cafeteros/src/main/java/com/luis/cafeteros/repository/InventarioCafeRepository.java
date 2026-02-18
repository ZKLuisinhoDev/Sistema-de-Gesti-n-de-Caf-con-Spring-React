package com.luis.cafeteros.repository;

import com.luis.cafeteros.model.InventarioCafe;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface InventarioCafeRepository extends JpaRepository<InventarioCafe, Long> {
    Optional<InventarioCafe> findBySedeId(Long sedeId);
}
