package com.project.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.persistence.Id;

@Entity
@Table(name = "repositories")
public class Repo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "repo_id")
    private Long repoId;
    @Column(name = "project_id", nullable = false)
    private Long projectId;
    @Column(name = "repo_name", nullable = false)
    private String repoName;
    @Column(nullable = false)
    private String provider = "GITHUB";
    @Column(name = "repository_url", nullable = false)
    private String repositoryUrl;
    @Column(name = "default_branch")
    private String defaultBranch = "main";
    private String language;
    @Column(name = "repo_type")
    private String repoType;
    @Column(name = "gitignore_template")
    private String gitignoreTemplate;
    @Column(name = "init_readme")
    private Boolean initReadme = false;
    @Column(name = "init_gitignore")
    private Boolean initGitignore = false;
    @Column(name = "init_license")
    private Boolean initLicense = false;
    @Column(name = "is_connected")
    private Boolean isConnected = false;
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // ===== Getters & Setters =====
    public Long getRepoId() {
        return repoId;
    }

    public void setRepoId(Long repoId) {
        this.repoId = repoId;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public String getRepoName() {
        return repoName;
    }

    public void setRepoName(String repoName) {
        this.repoName = repoName;
    }

    public String getProvider() {
        return provider;
    }

    public void setProvider(String provider) {
        this.provider = provider;
    }

    public String getRepositoryUrl() {
        return repositoryUrl;
    }

    public void setRepositoryUrl(String repositoryUrl) {
        this.repositoryUrl = repositoryUrl;
    }

    public String getDefaultBranch() {
        return defaultBranch;
    }

    public void setDefaultBranch(String defaultBranch) {
        this.defaultBranch = defaultBranch;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public String getRepoType() {
        return repoType;
    }

    public void setRepoType(String repoType) {
        this.repoType = repoType;
    }

    public String getGitignoreTemplate() {
        return gitignoreTemplate;
    }

    public void setGitignoreTemplate(String gitignoreTemplate) {
        this.gitignoreTemplate = gitignoreTemplate;
    }

    public Boolean getInitReadme() {
        return initReadme;
    }

    public void setInitReadme(Boolean initReadme) {
        this.initReadme = initReadme;
    }

    public Boolean getInitGitignore() {
        return initGitignore;
    }

    public void setInitGitignore(Boolean initGitignore) {
        this.initGitignore = initGitignore;
    }

    public Boolean getInitLicense() {
        return initLicense;
    }

    public void setInitLicense(Boolean initLicense) {
        this.initLicense = initLicense;
    }

    public Boolean getIsConnected() {
        return isConnected;
    }

    public void setIsConnected(Boolean isConnected) {
        this.isConnected = isConnected;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
