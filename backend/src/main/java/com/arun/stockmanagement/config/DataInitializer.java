package com.arun.stockmanagement.config;

import com.arun.stockmanagement.entity.Role;
import com.arun.stockmanagement.entity.RoleType;
import com.arun.stockmanagement.entity.Status;
import com.arun.stockmanagement.entity.UiRecord;
import com.arun.stockmanagement.entity.User;
import com.arun.stockmanagement.repository.RoleRepository;
import com.arun.stockmanagement.repository.UiRecordRepository;
import com.arun.stockmanagement.repository.UserRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initData(RoleRepository roleRepository,
                               UserRepository userRepository,
                               UiRecordRepository uiRecordRepository,
                               PasswordEncoder passwordEncoder,
                               ObjectMapper objectMapper) {
        return args -> {
            seedRoles(roleRepository);
            seedUsers(userRepository, roleRepository, passwordEncoder);
            if (uiRecordRepository.count() == 0) {
                seedUiData(uiRecordRepository, objectMapper);
            }
        };
    }

    private void seedRoles(RoleRepository roleRepository) {
        for (RoleType type : RoleType.values()) {
            roleRepository.findByName(type).orElseGet(() -> {
                Role role = new Role();
                role.setName(type);
                role.setDescription(type.name() + " role");
                role.setStatus(Status.ACTIVE);
                return roleRepository.save(role);
            });
        }
    }

    private void seedUsers(UserRepository userRepository, RoleRepository roleRepository, PasswordEncoder passwordEncoder) {
        createUserIfMissing(userRepository, roleRepository, passwordEncoder, "admin", "admin@example.com", "Password123!", RoleType.ADMIN);
        createUserIfMissing(userRepository, roleRepository, passwordEncoder, "manager", "manager@example.com", "Manager123!", RoleType.MANAGER);
        createUserIfMissing(userRepository, roleRepository, passwordEncoder, "staff", "staff@example.com", "Staff123!", RoleType.STAFF);
    }

    private void createUserIfMissing(UserRepository userRepository, RoleRepository roleRepository, PasswordEncoder passwordEncoder,
                                     String username, String email, String password, RoleType roleType) {
        userRepository.findByUsername(username).orElseGet(() -> {
            User user = new User();
            user.setUsername(username);
            user.setEmail(email);
            user.setPassword(passwordEncoder.encode(password));
            user.setRole(roleRepository.findByName(roleType).orElseThrow());
            user.setStatus(Status.ACTIVE);
            return userRepository.save(user);
        });
    }

    private void seedUiData(UiRecordRepository repo, ObjectMapper objectMapper) throws Exception {
        seed(repo, objectMapper, "store", "request-slip", List.of(
                row("RS-001", "Pending", mapOf("date", "2026-02-15", "department", "Production", "material", "Steel Plate", "quantity", 50, "requestedBy", "John Doe")),
                row("RS-002", "Approved", mapOf("date", "2026-02-14", "department", "Quality", "material", "Testing Chemicals", "quantity", 10, "requestedBy", "Priya Sharma"))
        ));
        seed(repo, objectMapper, "store", "request-approval", List.of(
                row("RSA-001", "Pending", mapOf("requestedBy", "John Doe", "material", "Steel Plate", "quantity", 50, "requestedDate", "2026-02-15"))
        ));
        seed(repo, objectMapper, "store", "material-issued", List.of(
                row("MI-001", "Issued", mapOf("slipId", "RS-002", "material", "Testing Chemicals", "quantity", 10, "issuedDate", "2026-02-14", "issuedBy", "Raj Kumar"))
        ));
        seed(repo, objectMapper, "store", "material-received", List.of(
                row("MR-001", "Received", mapOf("poNumber", "PO-2026-001", "supplier", "Steel Industries Ltd", "material", "Steel Plate", "quantity", 100, "receivedDate", "2026-02-15"))
        ));
        seed(repo, objectMapper, "store", "material-gate-pass", List.of(
                row("GP-001", "Active", mapOf("material", "Steel Plate", "quantity", 50, "destination", "Production Unit A", "issuedDate", "2026-02-15", "issuedBy", "Raj Kumar"))
        ));

        seed(repo, objectMapper, "purchase", "unit-master", List.of(
                row("U-001", "Active", mapOf("name", "Kilogram", "code", "KG", "description", "Weight measurement unit", "conversionFactor", 1)),
                row("U-002", "Active", mapOf("name", "Piece", "code", "PC", "description", "Individual item unit", "conversionFactor", 1))
        ));
        seed(repo, objectMapper, "purchase", "item-master", List.of(
                row("ITE-001", "Active", mapOf("name", "Steel Plate Grade A", "code", "SPA-001", "category", "Raw Materials", "unit", "KG")),
                row("ITE-002", "Active", mapOf("name", "Testing Chemical", "code", "TCH-003", "category", "Chemicals", "unit", "LTR"))
        ));
        seed(repo, objectMapper, "purchase", "purchase-order", List.of(
                row("PO-2026-001", "Pending", mapOf("vendor", "Steel Industries Ltd", "item", "Steel Plate Grade A", "quantity", 100, "unitPrice", 250, "totalAmount", 25000, "poDate", "2026-02-15"))
        ));
        seed(repo, objectMapper, "purchase", "approve-po", List.of(
                row("PO-2026-001", "Pending", mapOf("vendor", "Steel Industries Ltd", "item", "Steel Plate Grade A", "totalAmount", 25000, "submittedBy", "John Doe", "submittedDate", "2026-02-15"))
        ));
        seed(repo, objectMapper, "purchase", "vendor-master", List.of(
                row("VND-001", "Active", mapOf("name", "Steel Industries Ltd", "contactPerson", "Rajesh Kumar", "email", "rajesh@steelind.com", "phone", "+91-9123456789", "city", "Mumbai"))
        ));

        seed(repo, objectMapper, "production", "requisition-slip", List.of(
                row("PRS-1001", "Pending", mapOf("date", "2026-02-15", "requestedBy", "Shift A", "material", "Steel Plate", "quantity", 20))
        ));
        seed(repo, objectMapper, "production", "request-approval", List.of(
                row("PRS-1001", "Pending", mapOf("requestedBy", "Shift A", "material", "Steel Plate", "quantity", 20, "date", "2026-02-15"))
        ));
        seed(repo, objectMapper, "production", "material-request", List.of(
                row("PMR-001", "Pending", mapOf("requestDate", "2026-02-15", "shift", "Shift A", "material", "Lubricating Oil", "quantity", 5, "purpose", "Machine setup"))
        ));
        seed(repo, objectMapper, "production", "material-approval", List.of(
                row("PMA-001", "Pending", mapOf("requestedBy", "Shift A", "material", "Lubricating Oil", "quantity", 5, "approvedBy", "Manager"))
        ));
        seed(repo, objectMapper, "production", "send-quality", List.of(
                row("SQ-001", "Sent", mapOf("date", "2026-02-15", "batchNo", "B-1001", "product", "Steel Plate", "quantity", 10, "sentBy", "Supervisor"))
        ));

        seed(repo, objectMapper, "quality", "requisition-slip", List.of(
                row("QRS-001", "Pending", mapOf("date", "2026-02-15", "requestedBy", "Quality A", "material", "Testing Chemical", "quantity", 5))
        ));
        seed(repo, objectMapper, "quality", "requisition-approval", List.of(
                row("QRA-001", "Pending", mapOf("requestedBy", "Quality A", "material", "Testing Chemical", "quantity", 5, "date", "2026-02-15"))
        ));
        seed(repo, objectMapper, "quality", "material-received", List.of(
                row("QMR-001", "Received", mapOf("receiptDate", "2026-02-15", "fromProduction", "Shift A", "material", "Steel Plate", "quantity", 10, "batchNo", "B-1001"))
        ));
        seed(repo, objectMapper, "quality", "send-dispatch", List.of(
                row("QSD-001", "Pending", mapOf("date", "2026-02-15", "product", "Steel Plate", "quantity", 8, "dispatchTo", "Customer A", "approvedBy", "QA Lead"))
        ));

        seed(repo, objectMapper, "dispatch", "requisition-slip", List.of(
                row("DRS-001", "Pending", mapOf("date", "2026-02-15", "requestedBy", "Quality A", "material", "Packaging Box", "quantity", 50))
        ));
        seed(repo, objectMapper, "dispatch", "requisition-approval", List.of(
                row("DRA-001", "Pending", mapOf("requestedBy", "Quality A", "material", "Packaging Box", "quantity", 50, "date", "2026-02-15"))
        ));
        seed(repo, objectMapper, "dispatch", "quality-material-received", List.of(
                row("DQR-001", "Received", mapOf("material", "Steel Plate", "quantity", 10, "fromQuality", "Quality A", "receivedDate", "2026-02-15"))
        ));
        seed(repo, objectMapper, "dispatch", "dispatch-note", List.of(
                row("DN-001", "Pending", mapOf("material", "Steel Plate", "quantity", 8, "destination", "Customer A", "createdDate", "2026-02-15"))
        ));
        seed(repo, objectMapper, "dispatch", "dispatch-approval", List.of(
                row("DNA-001", "Pending", mapOf("material", "Steel Plate", "quantity", 8, "destination", "Customer A", "date", "2026-02-15"))
        ));

        seed(repo, objectMapper, "account", "requisition-slip", List.of(
                row("ARS-001", "Pending", mapOf("date", "2026-02-15", "requestedBy", "Accounts", "description", "Advance payment processing", "amount", 25000))
        ));
        seed(repo, objectMapper, "account", "requisition-approval", List.of(
                row("ARA-001", "Pending", mapOf("requestedBy", "Accounts", "description", "Advance payment processing", "amount", 25000, "date", "2026-02-15"))
        ));
        seed(repo, objectMapper, "account", "bill-entry", List.of(
                row("BILL-001", "Entered", mapOf("vendor", "Steel Industries Ltd", "invoiceNo", "INV-001", "invoiceDate", "2026-02-15", "amount", 25000, "gstAmount", 4500))
        ));
        seed(repo, objectMapper, "account", "payment-entry", List.of(
                row("PAY-001", "Processed", mapOf("vendor", "Steel Industries Ltd", "paymentDate", "2026-02-16", "amount", 29500, "paymentMode", "Bank Transfer", "referenceNo", "UTR001"))
        ));

        seed(repo, objectMapper, "hr", "department-master", List.of(
                row("DEP-001", "Active", mapOf("departmentName", "Production", "departmentCode", "PRD", "headOfDepartment", "Arun Vaish"))
        ));
        seed(repo, objectMapper, "hr", "employee-master", List.of(
                row("EMP-001", "Active", mapOf("employeeName", "Raj Kumar", "department", "Production", "designation", "Operator", "email", "raj@example.com", "phone", "+91-9000000001"))
        ));
        seed(repo, objectMapper, "hr", "designation-master", List.of(
                row("DES-001", "Active", mapOf("designationName", "Operator", "designationCode", "OPR", "level", "L1"))
        ));
        seed(repo, objectMapper, "hr", "salary-grade", List.of(
                row("G1", "Active", mapOf("minSalary", 300, "maxSalary", 500, "description", "Entry level"))
        ));
        seed(repo, objectMapper, "hr", "attendance-check", List.of(
                row("ATT-001", "Present", mapOf("date", "2026-02-16", "employeeId", "EMP-001", "name", "Raj Kumar", "inTime", "09:00", "outTime", "18:00"))
        ));
        seed(repo, objectMapper, "hr", "requisition-slip", List.of(
                row("HRR-001", "Pending", mapOf("date", "2026-02-15", "requestedBy", "EMP-002", "description", "Office Chairs"))
        ));
        seed(repo, objectMapper, "hr", "requisition-approval", List.of(
                row("HRA-001", "Pending", mapOf("requestedBy", "EMP-002", "description", "Office Chairs", "date", "2026-02-15"))
        ));
    }

    private void seed(UiRecordRepository repo, ObjectMapper objectMapper, String module, String section, List<SeedRow> rows) throws Exception {
        for (SeedRow row : rows) {
            UiRecord record = new UiRecord();
            record.setModuleName(module);
            record.setSectionName(section);
            record.setRecordCode(row.recordCode());
            record.setStatus(row.status());
            record.setDataJson(objectMapper.writeValueAsString(row.data()));
            repo.save(record);
        }
    }

    private record SeedRow(String recordCode, String status, Map<String, Object> data) {}
    private SeedRow row(String recordCode, String status, Map<String, Object> data) { return new SeedRow(recordCode, status, data); }

    private Map<String, Object> mapOf(Object... values) {
        Map<String, Object> map = new LinkedHashMap<>();
        for (int i = 0; i < values.length; i += 2) {
            map.put(String.valueOf(values[i]), values[i + 1]);
        }
        return map;
    }
}
