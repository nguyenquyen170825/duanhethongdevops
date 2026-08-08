package com.project.service;

import com.project.entity.Project;

import java.util.List;

import com.project.dto.CreateProjectRequest;

public interface ProjectService {

    Project createProject(CreateProjectRequest request);
    List<Project> getAllProject();
}
