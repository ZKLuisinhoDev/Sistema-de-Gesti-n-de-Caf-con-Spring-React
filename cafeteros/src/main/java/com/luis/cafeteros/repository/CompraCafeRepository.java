package com.luis.cafeteros.repository;

import com.luis.cafeteros.model.CompraCafe;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CompraCafeRepository extends JpaRepository<CompraCafe, Long> {
    Page<CompraCafe> findBySedeId(Long sedeId, Pageable pageable);

    Page<CompraCafe> findByCaficultorId(Long caficultorId, Pageable pageable);
}
