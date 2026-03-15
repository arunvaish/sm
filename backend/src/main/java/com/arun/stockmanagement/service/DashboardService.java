package com.arun.stockmanagement.service;

import com.arun.stockmanagement.dto.DashboardSummaryDto;
import com.arun.stockmanagement.repository.*;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;
    private final WarehouseRepository warehouseRepository;
    private final InventoryTransactionRepository inventoryTransactionRepository;

    public DashboardService(UserRepository userRepository, ProductRepository productRepository,
                            CategoryRepository categoryRepository, SupplierRepository supplierRepository,
                            WarehouseRepository warehouseRepository, InventoryTransactionRepository inventoryTransactionRepository) {
        this.userRepository = userRepository;
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.supplierRepository = supplierRepository;
        this.warehouseRepository = warehouseRepository;
        this.inventoryTransactionRepository = inventoryTransactionRepository;
    }

    public DashboardSummaryDto summary() {
        long lowStock = productRepository.findAll().stream()
                .filter(p -> p.getMinStock() <= p.getReorderLevel())
                .count();
        return new DashboardSummaryDto(
                userRepository.count(),
                productRepository.count(),
                categoryRepository.count(),
                supplierRepository.count(),
                warehouseRepository.count(),
                lowStock,
                inventoryTransactionRepository.count()
        );
    }
}
