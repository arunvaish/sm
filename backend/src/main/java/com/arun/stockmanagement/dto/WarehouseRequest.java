package com.arun.stockmanagement.dto;

import jakarta.validation.constraints.*;

public class WarehouseRequest {
    @NotBlank(message = "Warehouse code is required.") @Size(max = 50, message = "Warehouse code cannot exceed 50 characters.") private String code;
    @NotBlank(message = "Warehouse name is required.") @Size(max = 120, message = "Warehouse name cannot exceed 120 characters.") private String name;
    @Size(max = 120, message = "Location cannot exceed 120 characters.") private String location;
    @Size(max = 255, message = "Description cannot exceed 255 characters.") private String description;
    public String getCode() { return code; } public void setCode(String s) { this.code = s == null ? null : s.trim(); }
    public String getName() { return name; } public void setName(String s) { this.name = s == null ? null : s.trim(); }
    public String getLocation() { return location; } public void setLocation(String s) { this.location = s == null ? null : s.trim(); }
    public String getDescription() { return description; } public void setDescription(String s) { this.description = s == null ? null : s.trim(); }
}
