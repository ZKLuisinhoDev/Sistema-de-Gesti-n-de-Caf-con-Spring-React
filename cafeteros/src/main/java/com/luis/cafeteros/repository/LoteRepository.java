package com.luis.cafeteros.repository;

import com.luis.cafeteros.model.Lote;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoteRepository extends JpaRepository<Lote, Long> {
    Page<Lote> findByFincaId(Long fincaId, Pageable pageable);
}
