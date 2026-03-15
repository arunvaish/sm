package com.arun.stockmanagement.controller;

import com.arun.stockmanagement.dto.*;
import com.arun.stockmanagement.service.UserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;
    public UserController(UserService userService) { this.userService = userService; }

    @PostMapping("/public-signup")
    public ApiResponse<AuthResponse> publicSignup(@Valid @RequestBody PublicSignupRequest request) {
        return ApiResponse.success("Signup successful.", userService.publicSignup(request));
    }

    @GetMapping
    public ApiResponse<List<UserDto>> all() {
        return ApiResponse.success("Users fetched successfully.", userService.findAll());
    }

    @PostMapping
    public ApiResponse<UserDto> create(@Valid @RequestBody CreateUserRequest request) {
        return ApiResponse.success("User created successfully.", userService.create(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<UserDto> update(@PathVariable Long id, @Valid @RequestBody UpdateUserRequest request) {
        return ApiResponse.success("User updated successfully.", userService.update(id, request));
    }
}
