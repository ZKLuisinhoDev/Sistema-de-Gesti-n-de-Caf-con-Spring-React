package com.luis.cafeteros.repository;

import com.luis.cafeteros.model.Cosecha;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CosechaRepository extends JpaRepository<Cosecha, Long> {
    Page<Cosecha> findByLoteId(Long loteId, Pageable pageable);
}
