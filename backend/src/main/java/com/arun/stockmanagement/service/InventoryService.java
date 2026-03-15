package com.arun.stockmanagement.service;

import com.arun.stockmanagement.dto.InventoryTransactionRequest;
import com.arun.stockmanagement.entity.*;
import com.arun.stockmanagement.exception.BadRequestException;
import com.arun.stockmanagement.exception.ResourceNotFoundException;
import com.arun.stockmanagement.repository.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InventoryService {
    private final InventoryBalanceRepository inventoryBalanceRepository;
    private final InventoryTransactionRepository inventoryTransactionRepository;
    private final ProductRepository productRepository;
    private final WarehouseRepository warehouseRepository;
    private final UserRepository userRepository;

    public InventoryService(InventoryBalanceRepository inventoryBalanceRepository,
                            InventoryTransactionRepository inventoryTransactionRepository,
                            ProductRepository productRepository,
                            WarehouseRepository warehouseRepository,
                            UserRepository userRepository) {
        this.inventoryBalanceRepository = inventoryBalanceRepository;
        this.inventoryTransactionRepository = inventoryTransactionRepository;
        this.productRepository = productRepository;
        this.warehouseRepository = warehouseRepository;
        this.userRepository = userRepository;
    }

    public List<InventoryBalance> balances() {
        return inventoryBalanceRepository.findAll();
    }

    public List<InventoryTransaction> transactions() {
        return inventoryTransactionRepository.findAll();
    }

    public InventoryTransaction createTransaction(InventoryTransactionRequest request, String username) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found."));
        Warehouse warehouse = warehouseRepository.findById(request.getWarehouseId())
                .orElseThrow(() -> new ResourceNotFoundException("Warehouse not found."));
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        InventoryBalance balance = inventoryBalanceRepository.findByProductIdAndWarehouseId(product.getId(), warehouse.getId())
                .orElseGet(() -> {
                    InventoryBalance newBalance = new InventoryBalance();
                    newBalance.setProduct(product);
                    newBalance.setWarehouse(warehouse);
                    newBalance.setQuantity(0);
                    return newBalance;
                });

        int currentQty = balance.getQuantity();
        int newQty;
        switch (request.getMovementType()) {
            case OPENING, PURCHASE_IN, TRANSFER_IN, ADJUSTMENT_IN -> newQty = currentQty + request.getQuantity();
            case SALES_OUT, TRANSFER_OUT, ADJUSTMENT_OUT -> {
                newQty = currentQty - request.getQuantity();
                if (newQty < 0) {
                    throw new BadRequestException("Requested quantity exceeds available stock in the selected warehouse.");
                }
            }
            default -> throw new BadRequestException("Unsupported movement type.");
        }

        balance.setQuantity(newQty);
        inventoryBalanceRepository.save(balance);

        InventoryTransaction transaction = new InventoryTransaction();
        transaction.setProduct(product);
        transaction.setWarehouse(warehouse);
        transaction.setMovementType(request.getMovementType());
        transaction.setQuantity(request.getQuantity());
        transaction.setBalanceAfterTransaction(newQty);
        transaction.setRemarks(request.getRemarks());
        transaction.setCreatedBy(user);
        return inventoryTransactionRepository.save(transaction);
    }
}
