package com.arun.stockmanagement.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User extends BaseEntity {
    @Column(nullable = false, length = 100) private String fullName;
    @Column(nullable = false, unique = true, length = 30) private String username;
    @Column(nullable = false, unique = true, length = 120) private String email;
    @Column(length = 15) private String phone;
    @Column(nullable = false) private String password;
    @ManyToOne(fetch = FetchType.EAGER, optional = false) private Role role;

    public String getFullName() { return fullName; } public void setFullName(String fullName) { this.fullName = fullName; }
    public String getUsername() { return username; } public void setUsername(String username) { this.username = username; }
    public String getEmail() { return email; } public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; } public void setPhone(String phone) { this.phone = phone; }
    public String getPassword() { return password; } public void setPassword(String password) { this.password = password; }
    public Role getRole() { return role; } public void setRole(Role role) { this.role = role; }
}
