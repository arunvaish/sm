package com.arun.stockmanagement.dto;

import com.arun.stockmanagement.entity.RoleType;
import com.arun.stockmanagement.entity.Status;

public class UserDto {
    private Long id; private String fullName; private String username; private String email; private String phone; private RoleType role; private Status status;
    public UserDto(Long id, String fullName, String username, String email, String phone, RoleType role, Status status) {
        this.id = id; this.fullName = fullName; this.username = username; this.email = email; this.phone = phone; this.role = role; this.status = status;
    }
    public Long getId() { return id; } public String getFullName() { return fullName; } public String getUsername() { return username; }
    public String getEmail() { return email; } public String getPhone() { return phone; } public RoleType getRole() { return role; } public Status getStatus() { return status; }
}
