package com.arun.stockmanagement.service;

import com.arun.stockmanagement.dto.UiRecordRequest;
import com.arun.stockmanagement.dto.UiRecordResponse;
import com.arun.stockmanagement.entity.UiRecord;
import com.arun.stockmanagement.exception.ResourceNotFoundException;
import com.arun.stockmanagement.repository.UiRecordRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Map;

@Service
public class UiRecordService {
    private final UiRecordRepository repository;
    private final ObjectMapper objectMapper;

    public UiRecordService(UiRecordRepository repository, ObjectMapper objectMapper) {
        this.repository = repository;
        this.objectMapper = objectMapper;
    }

    public List<UiRecordResponse> list(String moduleName, String sectionName) {
        return repository.findByModuleNameAndSectionNameOrderByIdDesc(moduleName, sectionName)
                .stream().map(this::toResponse).toList();
    }

    public UiRecordResponse get(Long id) {
        return toResponse(find(id));
    }

    public UiRecordResponse create(UiRecordRequest request) {
        UiRecord entity = new UiRecord();
        apply(entity, request);
        return toResponse(repository.save(entity));
    }

    public UiRecordResponse update(Long id, UiRecordRequest request) {
        UiRecord entity = find(id);
        apply(entity, request);
        return toResponse(repository.save(entity));
    }

    public UiRecordResponse updateStatus(Long id, String status) {
        UiRecord entity = find(id);
        entity.setStatus(status);
        return toResponse(repository.save(entity));
    }

    private UiRecord find(Long id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Record not found."));
    }

    private void apply(UiRecord entity, UiRecordRequest request) {
        entity.setModuleName(request.getModuleName());
        entity.setSectionName(request.getSectionName());
        entity.setRecordCode(request.getRecordCode());
        entity.setStatus(request.getStatus() == null || request.getStatus().isBlank() ? "Pending" : request.getStatus());
        try {
            entity.setDataJson(objectMapper.writeValueAsString(request.getData()));
        } catch (Exception ex) {
            throw new IllegalArgumentException("Unable to save record data.");
        }
    }

    private UiRecordResponse toResponse(UiRecord entity) {
        try {
            Map<String, Object> data = entity.getDataJson() == null || entity.getDataJson().isBlank()
                    ? Collections.emptyMap()
                    : objectMapper.readValue(entity.getDataJson(), new TypeReference<>() {});
            return new UiRecordResponse(entity.getId(), entity.getModuleName(), entity.getSectionName(), entity.getRecordCode(),
                    entity.getStatus(), data, entity.getCreatedAt(), entity.getUpdatedAt());
        } catch (Exception ex) {
            throw new IllegalArgumentException("Unable to read record data.");
        }
    }
}
