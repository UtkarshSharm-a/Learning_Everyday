package com.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.demo.entity.product;

/**
 * JpaRepository
 */
public interface ProductRepository
        extends JpaRepository<product, Long> {
}