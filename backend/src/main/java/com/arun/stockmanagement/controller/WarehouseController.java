package com.arun.stockmanagement.controller;

import com.arun.stockmanagement.dto.*;
import com.arun.stockmanagement.entity.Warehouse;
import com.arun.stockmanagement.service.WarehouseService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/warehouses")
public class WarehouseController {
    private final WarehouseService service;

    public WarehouseController(WarehouseService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<Warehouse>> all() {
        return ApiResponse.success("Warehouses fetched successfully.", service.findAll());
    }

    @PostMapping
    public ApiResponse<Warehouse> create(@Valid @RequestBody WarehouseRequest request) {
        return ApiResponse.success("Warehouse created successfully.", service.create(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<Warehouse> update(@PathVariable Long id, @Valid @RequestBody WarehouseRequest request) {
        return ApiResponse.success("Warehouse updated successfully.", service.update(id, request));
    }
}
