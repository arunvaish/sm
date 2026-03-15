package com.arun.stockmanagement.controller;

import com.arun.stockmanagement.dto.*;
import com.arun.stockmanagement.entity.InventoryBalance;
import com.arun.stockmanagement.entity.InventoryTransaction;
import com.arun.stockmanagement.service.InventoryService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
public class InventoryController {
    private final InventoryService inventoryService;
    public InventoryController(InventoryService inventoryService) { this.inventoryService = inventoryService; }

    @GetMapping("/balances")
    public ApiResponse<List<InventoryBalance>> balances() {
        return ApiResponse.success("Inventory balances fetched successfully.", inventoryService.balances());
    }

    @GetMapping("/transactions")
    public ApiResponse<List<InventoryTransaction>> transactions() {
        return ApiResponse.success("Inventory transactions fetched successfully.", inventoryService.transactions());
    }

    @PostMapping("/transactions")
    public ApiResponse<InventoryTransaction> create(@Valid @RequestBody InventoryTransactionRequest request,
                                                    Authentication authentication) {
        return ApiResponse.success("Inventory transaction created successfully.",
                inventoryService.createTransaction(request, authentication.getName()));
    }
}
