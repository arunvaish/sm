package com.arun.stockmanagement.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "warehouses")
public class Warehouse extends BaseEntity {
    @Column(nullable = false, unique = true, length = 50) private String code;
    @Column(nullable = false, length = 120) private String name;
    @Column(length = 120) private String location;
    @Column(length = 255) private String description;
    public String getCode() { return code; } public void setCode(String code) { this.code = code; }
    public String getName() { return name; } public void setName(String name) { this.name = name; }
    public String getLocation() { return location; } public void setLocation(String location) { this.location = location; }
    public String getDescription() { return description; } public void setDescription(String description) { this.description = description; }
}
