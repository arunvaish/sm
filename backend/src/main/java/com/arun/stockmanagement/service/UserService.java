package com.arun.stockmanagement.service;

import com.arun.stockmanagement.dto.*;
import com.arun.stockmanagement.entity.Role;
import com.arun.stockmanagement.entity.User;
import com.arun.stockmanagement.exception.BadRequestException;
import com.arun.stockmanagement.exception.ResourceNotFoundException;
import com.arun.stockmanagement.repository.RoleRepository;
import com.arun.stockmanagement.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthService authService;

    public UserService(UserRepository userRepository, RoleRepository roleRepository,
                       PasswordEncoder passwordEncoder, AuthService authService) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.authService = authService;
    }

    public List<UserDto> findAll() {
        return userRepository.findAll().stream().map(authService::mapUser).toList();
    }

    public UserDto create(CreateUserRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new BadRequestException("This username is already in use.");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("This email address is already registered.");
        }
        Role role = roleRepository.findByName(request.getRole())
                .orElseThrow(() -> new ResourceNotFoundException("Role not found."));

        User user = new User();
        user.setFullName(request.getFullName());
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);
        return authService.mapUser(userRepository.save(user));
    }

    public AuthResponse publicSignup(PublicSignupRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new BadRequestException("This username is already in use.");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("This email address is already registered.");
        }
        Role role = roleRepository.findByName(com.arun.stockmanagement.entity.RoleType.STAFF)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found."));
        User user = new User();
        user.setFullName(request.getUsername());
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);
        User saved = userRepository.save(user);
        String token = authService.issueToken(saved);
        return new AuthResponse(token, authService.mapUser(saved));
    }

    public UserDto update(Long id, UpdateUserRequest request) {
        User user = userRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("User not found."));
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setStatus(request.getStatus());
        user.setRole(roleRepository.findByName(request.getRole())
                .orElseThrow(() -> new ResourceNotFoundException("Role not found.")));
        return authService.mapUser(userRepository.save(user));
    }
}
