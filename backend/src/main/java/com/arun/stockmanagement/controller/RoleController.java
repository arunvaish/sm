package com.arun.stockmanagement.controller;

import com.arun.stockmanagement.dto.ApiResponse;
import com.arun.stockmanagement.entity.Role;
import com.arun.stockmanagement.service.RoleService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/roles")
public class RoleController {
    private final RoleService roleService;
    public RoleController(RoleService roleService) { this.roleService = roleService; }

    @GetMapping
    public ApiResponse<List<Role>> all() {
        return ApiResponse.success("Roles fetched successfully.", roleService.findAll());
    }
}
