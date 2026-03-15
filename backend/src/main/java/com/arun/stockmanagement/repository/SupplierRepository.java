package com.arun.stockmanagement.repository;

import com.arun.stockmanagement.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface SupplierRepository extends JpaRepository<Supplier, Long> {
    boolean existsByCode(String code);
}
