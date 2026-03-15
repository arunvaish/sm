package com.arun.stockmanagement.repository;

import com.arun.stockmanagement.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface InventoryBalanceRepository extends JpaRepository<InventoryBalance, Long> {
    Optional<InventoryBalance> findByProductIdAndWarehouseId(Long productId, Long warehouseId);
}
