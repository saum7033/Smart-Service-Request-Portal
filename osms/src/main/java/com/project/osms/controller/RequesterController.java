package com.project.osms.controller;

import com.project.osms.entity.AppUser;
import com.project.osms.entity.Request;
import com.project.osms.service.RequestService;
import com.project.osms.service.UserService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/requester")
@CrossOrigin(origins = "http://localhost:3000")
public class RequesterController {

    @Autowired
    private RequestService requestService;

    @Autowired
    private UserService userService;

    @GetMapping("/profile")
    public AppUser getProfile() {
        // For simplicity, return first user or something, but in real, get from auth
        return userService.findAll().stream().filter(u -> "REQUESTER".equals(u.getRole())).findFirst().orElse(null);
    }

    @PostMapping("/requests")
    public Request submitRequest(@RequestBody Request request) {
        request.setStatus("PENDING");
        return requestService.save(request);
    }

    @GetMapping("/requests/{id}")
    public Request getRequestById(@PathVariable Long id) {
        return requestService.findById(id);
    }

    @GetMapping("/requests")
    public List<Request> getMyRequests() {
        AppUser requester = getProfile();
        return requestService.findAll().stream()
                .filter(r -> requester != null && requester.equals(r.getRequester()))
                .collect(java.util.stream.Collectors.toList());
    }

}