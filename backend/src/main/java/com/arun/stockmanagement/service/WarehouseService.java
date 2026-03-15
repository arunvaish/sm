package com.arun.stockmanagement.service;

import com.arun.stockmanagement.dto.WarehouseRequest;
import com.arun.stockmanagement.entity.Warehouse;
import com.arun.stockmanagement.exception.BadRequestException;
import com.arun.stockmanagement.exception.ResourceNotFoundException;
import com.arun.stockmanagement.repository.WarehouseRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class WarehouseService {
    private final WarehouseRepository repository;

    public WarehouseService(WarehouseRepository repository) {
        this.repository = repository;
    }

    public List<Warehouse> findAll() {
        return repository.findAll();
    }

    public Warehouse create(WarehouseRequest request) {
        if (repository.existsByCode(request.getCode())) {
            throw new BadRequestException("A record with the same code already exists.");
        }
        Warehouse entity = new Warehouse();
        entity.setCode(request.getCode()); entity.setName(request.getName()); entity.setLocation(request.getLocation()); entity.setDescription(request.getDescription());
        return repository.save(entity);
    }

    public Warehouse update(Long id, WarehouseRequest request) {
        Warehouse entity = repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Warehouse not found."));
        entity.setCode(request.getCode()); entity.setName(request.getName()); entity.setLocation(request.getLocation()); entity.setDescription(request.getDescription());
        return repository.save(entity);
    }
}
