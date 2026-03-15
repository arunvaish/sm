package com.arun.stockmanagement.dto;

import jakarta.validation.constraints.*;

public class CategoryRequest {
    @NotBlank(message = "Category code is required.") @Size(max = 50, message = "Category code cannot exceed 50 characters.") private String code;
    @NotBlank(message = "Category name is required.") @Size(max = 100, message = "Category name cannot exceed 100 characters.") private String name;
    @Size(max = 255, message = "Description cannot exceed 255 characters.") private String description;
    public String getCode() { return code; } public void setCode(String s) { this.code = s == null ? null : s.trim(); }
    public String getName() { return name; } public void setName(String s) { this.name = s == null ? null : s.trim(); }
    public String getDescription() { return description; } public void setDescription(String s) { this.description = s == null ? null : s.trim(); }
}
