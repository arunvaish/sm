package com.arun.stockmanagement.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public class ProductRequest {
    @NotBlank(message = "Product code is required.") @Size(max = 50, message = "Product code cannot exceed 50 characters.") private String sku;
    @NotBlank(message = "Product name is required.") @Size(max = 150, message = "Product name cannot exceed 150 characters.") private String name;
    @Size(max = 255, message = "Description cannot exceed 255 characters.") private String description;
    @NotNull(message = "Please select a category.") private Long categoryId;
    private Long supplierId;
    @NotNull(message = "Purchase price is required.") @DecimalMin(value = "0.00", message = "Purchase price cannot be negative.") private BigDecimal purchasePrice;
    @NotNull(message = "Selling price is required.") @DecimalMin(value = "0.00", message = "Selling price cannot be negative.") private BigDecimal sellingPrice;
    @NotNull(message = "Reorder level is required.") @Min(value = 0, message = "Reorder level cannot be negative.") private Integer reorderLevel;
    @NotNull(message = "Minimum stock is required.") @Min(value = 0, message = "Minimum stock cannot be negative.") private Integer minStock;
    @NotNull(message = "Maximum stock is required.") @Min(value = 0, message = "Maximum stock cannot be negative.") private Integer maxStock;
    public String getSku() { return sku; } public void setSku(String s) { this.sku = s == null ? null : s.trim(); }
    public String getName() { return name; } public void setName(String s) { this.name = s == null ? null : s.trim(); }
    public String getDescription() { return description; } public void setDescription(String s) { this.description = s == null ? null : s.trim(); }
    public Long getCategoryId() { return categoryId; } public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
    public Long getSupplierId() { return supplierId; } public void setSupplierId(Long supplierId) { this.supplierId = supplierId; }
    public BigDecimal getPurchasePrice() { return purchasePrice; } public void setPurchasePrice(BigDecimal purchasePrice) { this.purchasePrice = purchasePrice; }
    public BigDecimal getSellingPrice() { return sellingPrice; } public void setSellingPrice(BigDecimal sellingPrice) { this.sellingPrice = sellingPrice; }
    public Integer getReorderLevel() { return reorderLevel; } public void setReorderLevel(Integer reorderLevel) { this.reorderLevel = reorderLevel; }
    public Integer getMinStock() { return minStock; } public void setMinStock(Integer minStock) { this.minStock = minStock; }
    public Integer getMaxStock() { return maxStock; } public void setMaxStock(Integer maxStock) { this.maxStock = maxStock; }
}
