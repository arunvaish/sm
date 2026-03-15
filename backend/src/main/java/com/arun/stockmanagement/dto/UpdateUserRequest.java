package com.arun.stockmanagement.dto;

import com.arun.stockmanagement.entity.RoleType;
import com.arun.stockmanagement.entity.Status;
import jakarta.validation.constraints.*;

public class UpdateUserRequest {
    @NotBlank(message = "Full name is required.") @Size(min = 2, max = 100, message = "Full name must be between 2 and 100 characters.") private String fullName;
    @NotBlank(message = "Email address is required.") @Email(message = "Please enter a valid email address.") private String email;
    @Pattern(regexp = "^$|^[0-9]{10}$", message = "Please enter a valid 10-digit phone number.") private String phone;
    @NotNull(message = "Please select a role.") private RoleType role;
    @NotNull(message = "Please select a status.") private Status status;
    public String getFullName() { return fullName; } public void setFullName(String s) { this.fullName = s == null ? null : s.trim(); }
    public String getEmail() { return email; } public void setEmail(String s) { this.email = s == null ? null : s.trim(); }
    public String getPhone() { return phone; } public void setPhone(String s) { this.phone = s == null ? null : s.trim(); }
    public RoleType getRole() { return role; } public void setRole(RoleType role) { this.role = role; }
    public Status getStatus() { return status; } public void setStatus(Status status) { this.status = status; }
}
