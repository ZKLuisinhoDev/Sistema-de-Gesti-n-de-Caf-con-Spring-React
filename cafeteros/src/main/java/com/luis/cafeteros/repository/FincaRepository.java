package com.luis.cafeteros.repository;

import com.luis.cafeteros.model.Finca;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FincaRepository extends JpaRepository<Finca, Long> {
    Page<Finca> findByCaficultorId(Long caficultorId, Pageable pageable);
}
