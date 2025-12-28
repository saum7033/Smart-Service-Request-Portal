package com.project.osms.controller;

import com.project.osms.entity.AppUser;
import com.project.osms.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class TechnicianController {

    @Autowired
    private UserService userService;

    @GetMapping("/technicians")
    public List<AppUser> getAllTechnicians() {
        return userService.findAll().stream()
                .filter(user -> "TECHNICIAN".equals(user.getRole()))
                .collect(Collectors.toList());
    }

    @PostMapping("/technicians")
    public AppUser addTechnician(@RequestBody AppUser technician) {
        technician.setRole("TECHNICIAN");
        return userService.save(technician);
    }
}