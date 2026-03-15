package com.arun.stockmanagement.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "inventory_transactions")
public class InventoryTransaction extends BaseEntity {
    @ManyToOne(optional = false) private Product product;
    @ManyToOne(optional = false) private Warehouse warehouse;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 30) private MovementType movementType;
    @Column(nullable = false) private Integer quantity;
    @Column(nullable = false) private Integer balanceAfterTransaction;
    @Column(length = 255) private String remarks;
    @ManyToOne(optional = false) private User createdBy;
    public Product getProduct() { return product; } public void setProduct(Product product) { this.product = product; }
    public Warehouse getWarehouse() { return warehouse; } public void setWarehouse(Warehouse warehouse) { this.warehouse = warehouse; }
    public MovementType getMovementType() { return movementType; } public void setMovementType(MovementType movementType) { this.movementType = movementType; }
    public Integer getQuantity() { return quantity; } public void setQuantity(Integer quantity) { this.quantity = quantity; }
    public Integer getBalanceAfterTransaction() { return balanceAfterTransaction; } public void setBalanceAfterTransaction(Integer b) { this.balanceAfterTransaction = b; }
    public String getRemarks() { return remarks; } public void setRemarks(String remarks) { this.remarks = remarks; }
    public User getCreatedBy() { return createdBy; } public void setCreatedBy(User createdBy) { this.createdBy = createdBy; }
}
