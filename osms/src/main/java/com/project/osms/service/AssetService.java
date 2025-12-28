package com.project.osms.service;

import com.project.osms.entity.Asset;
import com.project.osms.repository.AssetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AssetService {

    @Autowired
    private AssetRepository assetRepository;

    public List<Asset> findAll() {
        return assetRepository.findAll();
    }

    public Asset save(Asset asset) {
        return assetRepository.save(asset);
    }
}