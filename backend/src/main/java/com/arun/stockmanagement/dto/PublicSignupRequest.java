package com.arun.stockmanagement.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class PublicSignupRequest {
    @NotBlank(message = "Username is required.")
    @Pattern(regexp = "^[A-Za-z0-9_.-]{3,30}$", message = "Username can contain only letters, numbers, underscores, hyphens, and dots.")
    private String username;
    @NotBlank(message = "Email address is required.")
    @Email(message = "Please enter a valid email address.")
    private String email;
    @NotBlank(message = "Password is required.")
    @Pattern(regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z\\d]).{8,}$", message = "Password must include at least one uppercase letter, one lowercase letter, one number, and one special character.")
    private String password;

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}
