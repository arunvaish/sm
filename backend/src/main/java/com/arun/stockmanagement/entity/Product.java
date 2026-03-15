package com.arun.stockmanagement.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "products")
public class Product extends BaseEntity {
    @Column(nullable = false, unique = true, length = 50) private String sku;
    @Column(nullable = false, length = 150) private String name;
    @Column(length = 255) private String description;
    @ManyToOne(optional = false) private Category category;
    @ManyToOne private Supplier supplier;
    @Column(nullable = false, precision = 12, scale = 2) private BigDecimal purchasePrice = BigDecimal.ZERO;
    @Column(nullable = false, precision = 12, scale = 2) private BigDecimal sellingPrice = BigDecimal.ZERO;
    @Column(nullable = false) private Integer reorderLevel = 0;
    @Column(nullable = false) private Integer minStock = 0;
    @Column(nullable = false) private Integer maxStock = 0;
    public String getSku() { return sku; } public void setSku(String sku) { this.sku = sku; }
    public String getName() { return name; } public void setName(String name) { this.name = name; }
    public String getDescription() { return description; } public void setDescription(String description) { this.description = description; }
    public Category getCategory() { return category; } public void setCategory(Category category) { this.category = category; }
    public Supplier getSupplier() { return supplier; } public void setSupplier(Supplier supplier) { this.supplier = supplier; }
    public BigDecimal getPurchasePrice() { return purchasePrice; } public void setPurchasePrice(BigDecimal purchasePrice) { this.purchasePrice = purchasePrice; }
    public BigDecimal getSellingPrice() { return sellingPrice; } public void setSellingPrice(BigDecimal sellingPrice) { this.sellingPrice = sellingPrice; }
    public Integer getReorderLevel() { return reorderLevel; } public void setReorderLevel(Integer reorderLevel) { this.reorderLevel = reorderLevel; }
    public Integer getMinStock() { return minStock; } public void setMinStock(Integer minStock) { this.minStock = minStock; }
    public Integer getMaxStock() { return maxStock; } public void setMaxStock(Integer maxStock) { this.maxStock = maxStock; }
}
