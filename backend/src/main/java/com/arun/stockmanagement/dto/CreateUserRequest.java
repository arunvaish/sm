package com.arun.stockmanagement.dto;

import com.arun.stockmanagement.entity.RoleType;
import jakarta.validation.constraints.*;

public class CreateUserRequest {
    @NotBlank(message = "Full name is required.") @Size(min = 2, max = 100, message = "Full name must be between 2 and 100 characters.") private String fullName;
    @NotBlank(message = "Username is required.") @Pattern(regexp = "^[A-Za-z0-9_.-]{3,30}$", message = "Username can contain only letters, numbers, underscores, hyphens, and dots.") private String username;
    @NotBlank(message = "Email address is required.") @Email(message = "Please enter a valid email address.") private String email;
    @Pattern(regexp = "^$|^[0-9]{10}$", message = "Please enter a valid 10-digit phone number.") private String phone;
    @NotBlank(message = "Password is required.") @Pattern(regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z\\d]).{8,}$", message = "Password must include at least one uppercase letter, one lowercase letter, one number, and one special character.") private String password;
    @NotNull(message = "Please select a role.") private RoleType role;
    public String getFullName() { return fullName; } public void setFullName(String s) { this.fullName = s == null ? null : s.trim(); }
    public String getUsername() { return username; } public void setUsername(String s) { this.username = s == null ? null : s.trim(); }
    public String getEmail() { return email; } public void setEmail(String s) { this.email = s == null ? null : s.trim(); }
    public String getPhone() { return phone; } public void setPhone(String s) { this.phone = s == null ? null : s.trim(); }
    public String getPassword() { return password; } public void setPassword(String password) { this.password = password; }
    public RoleType getRole() { return role; } public void setRole(RoleType role) { this.role = role; }
}
