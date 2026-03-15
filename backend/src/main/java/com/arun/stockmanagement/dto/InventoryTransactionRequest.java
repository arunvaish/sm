package com.arun.stockmanagement.dto;

import com.arun.stockmanagement.entity.MovementType;
import jakarta.validation.constraints.*;

public class InventoryTransactionRequest {
    @NotNull(message = "Please select a product.") private Long productId;
    @NotNull(message = "Please select a warehouse.") private Long warehouseId;
    @NotNull(message = "Please select a movement type.") private MovementType movementType;
    @NotNull(message = "Quantity is required.") @Min(value = 1, message = "Quantity must be greater than zero.") private Integer quantity;
    @Size(max = 255, message = "Remarks cannot exceed 255 characters.") private String remarks;
    public Long getProductId() { return productId; } public void setProductId(Long productId) { this.productId = productId; }
    public Long getWarehouseId() { return warehouseId; } public void setWarehouseId(Long warehouseId) { this.warehouseId = warehouseId; }
    public MovementType getMovementType() { return movementType; } public void setMovementType(MovementType movementType) { this.movementType = movementType; }
    public Integer getQuantity() { return quantity; } public void setQuantity(Integer quantity) { this.quantity = quantity; }
    public String getRemarks() { return remarks; } public void setRemarks(String s) { this.remarks = s == null ? null : s.trim(); }
}
