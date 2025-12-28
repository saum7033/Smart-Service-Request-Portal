package com.project.osms.service;

import com.project.osms.entity.Request;
import com.project.osms.repository.RequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RequestService {

    @Autowired
    private RequestRepository requestRepository;

    public List<Request> findAll() {
        return requestRepository.findAll();
    }

    public Request save(Request request) {
        return requestRepository.save(request);
    }

    public List<Request> findByStatus(String status) {
        return requestRepository.findByStatus(status);
    }

    public Request findById(Long id) {
        return requestRepository.findById(id).orElse(null);
    }
}