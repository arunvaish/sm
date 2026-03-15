package com.arun.stockmanagement.controller;

import com.arun.stockmanagement.dto.*;
import com.arun.stockmanagement.entity.Product;
import com.arun.stockmanagement.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    private final ProductService productService;
    public ProductController(ProductService productService) { this.productService = productService; }

    @GetMapping
    public ApiResponse<List<Product>> all() {
        return ApiResponse.success("Products fetched successfully.", productService.findAll());
    }

    @PostMapping
    public ApiResponse<Product> create(@Valid @RequestBody ProductRequest request) {
        return ApiResponse.success("Product created successfully.", productService.create(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<Product> update(@PathVariable Long id, @Valid @RequestBody ProductRequest request) {
        return ApiResponse.success("Product updated successfully.", productService.update(id, request));
    }
}
