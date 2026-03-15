package com.arun.stockmanagement.service;

import com.arun.stockmanagement.dto.CategoryRequest;
import com.arun.stockmanagement.entity.Category;
import com.arun.stockmanagement.exception.BadRequestException;
import com.arun.stockmanagement.exception.ResourceNotFoundException;
import com.arun.stockmanagement.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CategoryService {
    private final CategoryRepository repository;

    public CategoryService(CategoryRepository repository) {
        this.repository = repository;
    }

    public List<Category> findAll() {
        return repository.findAll();
    }

    public Category create(CategoryRequest request) {
        if (repository.existsByCode(request.getCode())) {
            throw new BadRequestException("A record with the same code already exists.");
        }
        Category entity = new Category();
        entity.setCode(request.getCode()); entity.setName(request.getName()); entity.setDescription(request.getDescription());
        return repository.save(entity);
    }

    public Category update(Long id, CategoryRequest request) {
        Category entity = repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Category not found."));
        entity.setCode(request.getCode()); entity.setName(request.getName()); entity.setDescription(request.getDescription());
        return repository.save(entity);
    }
}
