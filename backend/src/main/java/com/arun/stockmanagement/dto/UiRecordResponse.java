package com.arun.stockmanagement.dto;

import java.time.LocalDateTime;
import java.util.Map;

public class UiRecordResponse {
    private Long id;
    private String moduleName;
    private String sectionName;
    private String recordCode;
    private String status;
    private Map<String, Object> data;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public UiRecordResponse(Long id, String moduleName, String sectionName, String recordCode, String status,
                            Map<String, Object> data, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.moduleName = moduleName;
        this.sectionName = sectionName;
        this.recordCode = recordCode;
        this.status = status;
        this.data = data;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() { return id; }
    public String getModuleName() { return moduleName; }
    public String getSectionName() { return sectionName; }
    public String getRecordCode() { return recordCode; }
    public String getStatus() { return status; }
    public Map<String, Object> getData() { return data; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
