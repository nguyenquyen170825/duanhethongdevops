package com.project.controller;

import com.project.repository.RepoRepository;
import com.project.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.project.dto.CreateProjectRequest;
import com.project.entity.Project;
import com.project.service.ProjectService;
import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    private final UserRepository userRepository;
    private final RepoRepository repoRepository;
    @Autowired
    private ProjectService projectService;

    ProjectController(RepoRepository repoRepository, UserRepository userRepository) {
        this.repoRepository = repoRepository;
        this.userRepository = userRepository;
    }

    @PostMapping
    public ResponseEntity<?> createProject(@RequestBody CreateProjectRequest request) {
        try {

            if (request.getUserId() == null) {
                request.setUserId(1L);
            }
            Project project = projectService.createProject(request);
            return ResponseEntity.ok(project);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body("Error creating project: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<?> getAllProject() {
        try {
            List<Project> project = projectService.getAllProject();
            return ResponseEntity.ok(project);
        } catch (Exception e) {
            // TODO: handle exception
            return ResponseEntity.badRequest().body("Error loading projects: " + e.getMessage());
        }
    }
}
