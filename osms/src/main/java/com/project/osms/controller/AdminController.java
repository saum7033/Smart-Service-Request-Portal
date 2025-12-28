package com.project.osms.controller;

import com.project.osms.entity.AppUser;
import com.project.osms.entity.Asset;
import com.project.osms.entity.Request;
import com.project.osms.service.AssetService;
import com.project.osms.service.RequestService;
import com.project.osms.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired
    private RequestService requestService;

    @Autowired
    private AssetService assetService;

    @Autowired
    private UserService userService;

    @GetMapping("/requests")
    public List<Request> getAllRequests() {
        return requestService.findAll();
    }

    @GetMapping("/assets")
    public List<Asset> getAllAssets() {
        return assetService.findAll();
    }

    @PostMapping("/assets")
    public Asset addAsset(@RequestBody Asset asset) {
        return assetService.save(asset);
    }

    @PostMapping("/assign")
    public Request assignTechnician(@RequestParam Long requestId, @RequestParam Long technicianId) {
        Request request = requestService.findById(requestId);
        if (request != null) {
            AppUser technician = userService.findAll().stream()
                    .filter(u -> technicianId.equals(u.getId()))
                    .findFirst()
                    .orElse(null);
            if (technician != null) {
                request.setTechnician(technician);
                request.setStatus("ASSIGNED");
                request.setAssignedDate(java.time.LocalDateTime.now());
                return requestService.save(request);
            }
        }
        return null;
    }

    @GetMapping("/dashboard")
    public Map<String, Long> getDashboardStats() {
        long totalRequests = requestService.findAll().size();
        long pendingRequests = requestService.findAll().stream().filter(r -> "PENDING".equals(r.getStatus())).count();
        long assignedRequests = requestService.findAll().stream().filter(r -> "ASSIGNED".equals(r.getStatus())).count();
        long completedRequests = requestService.findAll().stream().filter(r -> "COMPLETED".equals(r.getStatus())).count();
        long technicians = userService.findAll().stream().filter(u -> "TECHNICIAN".equals(u.getRole())).count();
        long assets = assetService.findAll().size();

        Map<String, Long> stats = new HashMap<>();
        stats.put("totalRequests", totalRequests);
        stats.put("pendingRequests", pendingRequests);
        stats.put("assignedRequests", assignedRequests);
        stats.put("completedRequests", completedRequests);
        stats.put("technicians", technicians);
        stats.put("assets", assets);
        return stats;
    }

    @GetMapping("/work-orders")
    public List<Request> getWorkOrders() {
        return requestService.findAll().stream()
                .filter(r -> "ASSIGNED".equals(r.getStatus()) || "IN_PROGRESS".equals(r.getStatus()))
                .collect(java.util.stream.Collectors.toList());
    }

    @GetMapping("/sell-reports")
    public List<Map<String, Object>> getSellReports() {
        // Mock data for now
        List<Map<String, Object>> reports = new java.util.ArrayList<>();
        Map<String, Object> report1 = new HashMap<>();
        report1.put("id", 1);
        report1.put("item", "Printer Ink");
        report1.put("sold", 20);
        report1.put("revenue", 200);
        reports.add(report1);
        Map<String, Object> report2 = new HashMap<>();
        report2.put("id", 2);
        report2.put("item", "Mouse");
        report2.put("sold", 15);
        report2.put("revenue", 150);
        reports.add(report2);
        return reports;
    }

    @GetMapping("/work-reports")
    public List<Map<String, Object>> getWorkReports() {
        List<Map<String, Object>> reports = new java.util.ArrayList<>();
        List<AppUser> technicians = userService.findAll().stream().filter(u -> "TECHNICIAN".equals(u.getRole())).collect(java.util.stream.Collectors.toList());
        for (AppUser tech : technicians) {
            long completed = requestService.findAll().stream()
                    .filter(r -> "COMPLETED".equals(r.getStatus()) && tech.equals(r.getTechnician()))
                    .count();
            Map<String, Object> report = new HashMap<>();
            report.put("id", tech.getId());
            report.put("technician", tech.getName() != null ? tech.getName() : tech.getUsername());
            report.put("requestsCompleted", completed);
            reports.add(report);
        }
        return reports;
    }

    @PutMapping("/requests/{id}")
    public Request updateRequestStatus(@PathVariable Long id, @RequestParam String status) {
        Request request = requestService.findById(id);
        if (request != null) {
            request.setStatus(status.toUpperCase());
            if ("COMPLETED".equals(status.toUpperCase()) || "CLOSED".equals(status.toUpperCase())) {
                request.setCompletedDate(java.time.LocalDateTime.now());
            }
            return requestService.save(request);
        }
        return null;
    }

}