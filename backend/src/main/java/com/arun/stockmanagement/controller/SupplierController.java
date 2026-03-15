package com.arun.stockmanagement.controller;

import com.arun.stockmanagement.dto.*;
import com.arun.stockmanagement.entity.Supplier;
import com.arun.stockmanagement.service.SupplierService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/suppliers")
public class SupplierController {
    private final SupplierService service;

    public SupplierController(SupplierService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<Supplier>> all() {
        return ApiResponse.success("Suppliers fetched successfully.", service.findAll());
    }

    @PostMapping
    public ApiResponse<Supplier> create(@Valid @RequestBody SupplierRequest request) {
        return ApiResponse.success("Supplier created successfully.", service.create(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<Supplier> update(@PathVariable Long id, @Valid @RequestBody SupplierRequest request) {
        return ApiResponse.success("Supplier updated successfully.", service.update(id, request));
    }
}
