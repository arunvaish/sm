package com.arun.stockmanagement.service;

import com.arun.stockmanagement.dto.*;
import com.arun.stockmanagement.entity.User;
import com.arun.stockmanagement.exception.BadRequestException;
import com.arun.stockmanagement.repository.UserRepository;
import com.arun.stockmanagement.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.LockedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final JwtService jwtService;

    public AuthService(AuthenticationManager authenticationManager, UserRepository userRepository, JwtService jwtService) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    public AuthResponse login(LoginRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
            );
        } catch (BadCredentialsException | DisabledException | LockedException ex) {
            throw new BadRequestException("Invalid username or password.");
        }

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new BadRequestException("User not found."));
        String token = issueToken(user);
        return new AuthResponse(token, mapUser(user));
    }

    public String issueToken(User user) {
        return jwtService.generateToken(user.getUsername(), user.getRole().getName().name());
    }

    public UserDto currentUser(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new BadRequestException("User not found."));
        return mapUser(user);
    }

    public UserDto mapUser(User user) {
        return new UserDto(user.getId(), user.getFullName(), user.getUsername(), user.getEmail(),
                user.getPhone(), user.getRole().getName(), user.getStatus());
    }
}
