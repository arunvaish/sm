package com.arun.stockmanagement.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "inventory_balance", uniqueConstraints = @UniqueConstraint(columnNames = {"product_id", "warehouse_id"}))
public class InventoryBalance extends BaseEntity {
    @ManyToOne(optional = false) private Product product;
    @ManyToOne(optional = false) private Warehouse warehouse;
    @Column(nullable = false) private Integer quantity = 0;
    public Product getProduct() { return product; } public void setProduct(Product product) { this.product = product; }
    public Warehouse getWarehouse() { return warehouse; } public void setWarehouse(Warehouse warehouse) { this.warehouse = warehouse; }
    public Integer getQuantity() { return quantity; } public void setQuantity(Integer quantity) { this.quantity = quantity; }
}
