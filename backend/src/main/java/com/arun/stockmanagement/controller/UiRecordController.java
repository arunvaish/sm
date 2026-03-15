package com.arun.stockmanagement.controller;

import com.arun.stockmanagement.dto.ApiResponse;
import com.arun.stockmanagement.dto.UiRecordRequest;
import com.arun.stockmanagement.dto.UiRecordResponse;
import com.arun.stockmanagement.service.UiRecordService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ui-records")
public class UiRecordController {
    private final UiRecordService service;

    public UiRecordController(UiRecordService service) { this.service = service; }

    @GetMapping
    public ApiResponse<List<UiRecordResponse>> list(@RequestParam String moduleName, @RequestParam String sectionName) {
        return ApiResponse.success("Records fetched successfully.", service.list(moduleName, sectionName));
    }

    @GetMapping("/{id}")
    public ApiResponse<UiRecordResponse> get(@PathVariable Long id) {
        return ApiResponse.success("Record fetched successfully.", service.get(id));
    }

    @PostMapping
    public ApiResponse<UiRecordResponse> create(@Valid @RequestBody UiRecordRequest request) {
        return ApiResponse.success("Record created successfully.", service.create(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<UiRecordResponse> update(@PathVariable Long id, @Valid @RequestBody UiRecordRequest request) {
        return ApiResponse.success("Record updated successfully.", service.update(id, request));
    }

    @PatchMapping("/{id}/status")
    public ApiResponse<UiRecordResponse> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        return ApiResponse.success("Status updated successfully.", service.updateStatus(id, payload.getOrDefault("status", "Pending")));
    }
}
