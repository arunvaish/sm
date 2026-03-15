package com.arun.stockmanagement.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "suppliers")
public class Supplier extends BaseEntity {
    @Column(nullable = false, unique = true, length = 50) private String code;
    @Column(nullable = false, length = 120) private String name;
    @Column(length = 100) private String contactPerson;
    @Column(length = 120) private String email;
    @Column(length = 15) private String phone;
    @Column(length = 255) private String address;
    @Column(length = 20) private String gstin;
    public String getCode() { return code; } public void setCode(String code) { this.code = code; }
    public String getName() { return name; } public void setName(String name) { this.name = name; }
    public String getContactPerson() { return contactPerson; } public void setContactPerson(String contactPerson) { this.contactPerson = contactPerson; }
    public String getEmail() { return email; } public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; } public void setPhone(String phone) { this.phone = phone; }
    public String getAddress() { return address; } public void setAddress(String address) { this.address = address; }
    public String getGstin() { return gstin; } public void setGstin(String gstin) { this.gstin = gstin; }
}
