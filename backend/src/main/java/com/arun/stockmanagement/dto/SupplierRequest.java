package com.arun.stockmanagement.dto;

import jakarta.validation.constraints.*;

public class SupplierRequest {
    @NotBlank(message = "Supplier code is required.") @Size(max = 50, message = "Supplier code cannot exceed 50 characters.") private String code;
    @NotBlank(message = "Supplier name is required.") @Size(max = 120, message = "Supplier name cannot exceed 120 characters.") private String name;
    @Size(max = 100, message = "Contact person cannot exceed 100 characters.") private String contactPerson;
    @Email(message = "Please enter a valid email address.") private String email;
    @Pattern(regexp = "^$|^[0-9]{10}$", message = "Please enter a valid 10-digit phone number.") private String phone;
    @Size(max = 255, message = "Address cannot exceed 255 characters.") private String address;
    @Pattern(regexp = "^$|^[0-9A-Z]{15}$", message = "Please enter a valid GSTIN.") private String gstin;
    public String getCode() { return code; } public void setCode(String s) { this.code = s == null ? null : s.trim(); }
    public String getName() { return name; } public void setName(String s) { this.name = s == null ? null : s.trim(); }
    public String getContactPerson() { return contactPerson; } public void setContactPerson(String s) { this.contactPerson = s == null ? null : s.trim(); }
    public String getEmail() { return email; } public void setEmail(String s) { this.email = s == null ? null : s.trim(); }
    public String getPhone() { return phone; } public void setPhone(String s) { this.phone = s == null ? null : s.trim(); }
    public String getAddress() { return address; } public void setAddress(String s) { this.address = s == null ? null : s.trim(); }
    public String getGstin() { return gstin; } public void setGstin(String s) { this.gstin = s == null ? null : s.trim().toUpperCase(); }
}
