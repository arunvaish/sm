package com.arun.stockmanagement.service;

import com.arun.stockmanagement.dto.SupplierRequest;
import com.arun.stockmanagement.entity.Supplier;
import com.arun.stockmanagement.exception.BadRequestException;
import com.arun.stockmanagement.exception.ResourceNotFoundException;
import com.arun.stockmanagement.repository.SupplierRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class SupplierService {
    private final SupplierRepository repository;

    public SupplierService(SupplierRepository repository) {
        this.repository = repository;
    }

    public List<Supplier> findAll() {
        return repository.findAll();
    }

    public Supplier create(SupplierRequest request) {
        if (repository.existsByCode(request.getCode())) {
            throw new BadRequestException("A record with the same code already exists.");
        }
        Supplier entity = new Supplier();
        entity.setCode(request.getCode()); entity.setName(request.getName()); entity.setContactPerson(request.getContactPerson()); entity.setEmail(request.getEmail()); entity.setPhone(request.getPhone()); entity.setAddress(request.getAddress()); entity.setGstin(request.getGstin());
        return repository.save(entity);
    }

    public Supplier update(Long id, SupplierRequest request) {
        Supplier entity = repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Supplier not found."));
        entity.setCode(request.getCode()); entity.setName(request.getName()); entity.setContactPerson(request.getContactPerson()); entity.setEmail(request.getEmail()); entity.setPhone(request.getPhone()); entity.setAddress(request.getAddress()); entity.setGstin(request.getGstin());
        return repository.save(entity);
    }
}
