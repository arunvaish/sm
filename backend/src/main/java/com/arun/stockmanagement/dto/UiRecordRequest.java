package com.arun.stockmanagement.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.Map;

public class UiRecordRequest {
    @NotBlank(message = "Module is required.")
    private String moduleName;
    @NotBlank(message = "Section is required.")
    private String sectionName;
    @NotBlank(message = "Record code is required.")
    private String recordCode;
    private String status;
    @NotNull(message = "Record data is required.")
    private Map<String, Object> data;

    public String getModuleName() { return moduleName; }
    public void setModuleName(String moduleName) { this.moduleName = moduleName; }
    public String getSectionName() { return sectionName; }
    public void setSectionName(String sectionName) { this.sectionName = sectionName; }
    public String getRecordCode() { return recordCode; }
    public void setRecordCode(String recordCode) { this.recordCode = recordCode; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Map<String, Object> getData() { return data; }
    public void setData(Map<String, Object> data) { this.data = data; }
}
