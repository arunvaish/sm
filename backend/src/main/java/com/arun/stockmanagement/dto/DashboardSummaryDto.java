package com.arun.stockmanagement.dto;

public class DashboardSummaryDto {
    private long totalUsers, totalProducts, totalCategories, totalSuppliers, totalWarehouses, lowStockProducts, totalTransactions;
    public DashboardSummaryDto(long totalUsers, long totalProducts, long totalCategories, long totalSuppliers, long totalWarehouses, long lowStockProducts, long totalTransactions) {
        this.totalUsers = totalUsers; this.totalProducts = totalProducts; this.totalCategories = totalCategories; this.totalSuppliers = totalSuppliers; this.totalWarehouses = totalWarehouses; this.lowStockProducts = lowStockProducts; this.totalTransactions = totalTransactions;
    }
    public long getTotalUsers() { return totalUsers; } public long getTotalProducts() { return totalProducts; } public long getTotalCategories() { return totalCategories; }
    public long getTotalSuppliers() { return totalSuppliers; } public long getTotalWarehouses() { return totalWarehouses; } public long getLowStockProducts() { return lowStockProducts; } public long getTotalTransactions() { return totalTransactions; }
}
