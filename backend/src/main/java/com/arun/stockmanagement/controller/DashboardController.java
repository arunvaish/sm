package com.arun.stockmanagement.controller;

import com.arun.stockmanagement.dto.ApiResponse;
import com.arun.stockmanagement.dto.DashboardSummaryDto;
import com.arun.stockmanagement.service.DashboardService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardService dashboardService;
    public DashboardController(DashboardService dashboardService) { this.dashboardService = dashboardService; }

    @GetMapping("/summary")
    public ApiResponse<DashboardSummaryDto> summary() {
        return ApiResponse.success("Dashboard summary fetched successfully.", dashboardService.summary());
    }
}
