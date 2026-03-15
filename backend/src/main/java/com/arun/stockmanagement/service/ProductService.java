package com.arun.stockmanagement.service;

import com.arun.stockmanagement.dto.ProductRequest;
import com.arun.stockmanagement.entity.*;
import com.arun.stockmanagement.exception.BadRequestException;
import com.arun.stockmanagement.exception.ResourceNotFoundException;
import com.arun.stockmanagement.repository.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;

    public ProductService(ProductRepository productRepository, CategoryRepository categoryRepository, SupplierRepository supplierRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.supplierRepository = supplierRepository;
    }

    public List<Product> findAll() {
        return productRepository.findAll();
    }

    public Product create(ProductRequest request) {
        if (request.getMaxStock() < request.getMinStock()) {
            throw new BadRequestException("Maximum stock must be greater than or equal to minimum stock.");
        }
        if (productRepository.existsBySku(request.getSku())) {
            throw new BadRequestException("This product code already exists.");
        }
        Product product = new Product();
        apply(product, request);
        return productRepository.save(product);
    }

    public Product update(Long id, ProductRequest request) {
        if (request.getMaxStock() < request.getMinStock()) {
            throw new BadRequestException("Maximum stock must be greater than or equal to minimum stock.");
        }
        Product product = productRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Product not found."));
        apply(product, request);
        return productRepository.save(product);
    }

    private void apply(Product product, ProductRequest request) {
        product.setSku(request.getSku());
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setCategory(categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found.")));
        Supplier supplier = null;
        if (request.getSupplierId() != null) {
            supplier = supplierRepository.findById(request.getSupplierId())
                    .orElseThrow(() -> new ResourceNotFoundException("Supplier not found."));
        }
        product.setSupplier(supplier);
        product.setPurchasePrice(request.getPurchasePrice());
        product.setSellingPrice(request.getSellingPrice());
        product.setReorderLevel(request.getReorderLevel());
        product.setMinStock(request.getMinStock());
        product.setMaxStock(request.getMaxStock());
    }
}
