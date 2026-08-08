package com.project.dto;

public class CreateProjectRequest {

    // === Step 1: Basic Info ===
    private Long userId;
    private String projectName;
    private String projectKey;
    private String description;
    private String visibility;

    // === Step 2: Repository ===
    private String repoType;
    private String branch;
    private String gitignore;
    private boolean initReadme;
    private boolean initGitignore;
    private boolean initLicense;

    // === Step 3: CI/CD ===
    private boolean enableCICD;
    private String pipelineTemplate;
    private String buildTool;
    private String registry;

    // === Step 4: Infrastructure ===
    private String provider;
    private String deployTarget;

    // ===== Getters & Setters =====

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public String getProjectKey() {
        return projectKey;
    }

    public void setProjectKey(String projectKey) {
        this.projectKey = projectKey;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getVisibility() {
        return visibility;
    }

    public void setVisibility(String visibility) {
        this.visibility = visibility;
    }

    public String getRepoType() {
        return repoType;
    }

    public void setRepoType(String repoType) {
        this.repoType = repoType;
    }

    public String getBranch() {
        return branch;
    }

    public void setBranch(String branch) {
        this.branch = branch;
    }

    public String getGitignore() {
        return gitignore;
    }

    public void setGitignore(String gitignore) {
        this.gitignore = gitignore;
    }

    public boolean isInitReadme() {
        return initReadme;
    }

    public void setInitReadme(boolean initReadme) {
        this.initReadme = initReadme;
    }

    public boolean isInitGitignore() {
        return initGitignore;
    }

    public void setInitGitignore(boolean initGitignore) {
        this.initGitignore = initGitignore;
    }

    public boolean isInitLicense() {
        return initLicense;
    }

    public void setInitLicense(boolean initLicense) {
        this.initLicense = initLicense;
    }

    public boolean isEnableCICD() {
        return enableCICD;
    }

    public void setEnableCICD(boolean enableCICD) {
        this.enableCICD = enableCICD;
    }

    public String getPipelineTemplate() {
        return pipelineTemplate;
    }

    public void setPipelineTemplate(String pipelineTemplate) {
        this.pipelineTemplate = pipelineTemplate;
    }

    public String getBuildTool() {
        return buildTool;
    }

    public void setBuildTool(String buildTool) {
        this.buildTool = buildTool;
    }

    public String getRegistry() {
        return registry;
    }

    public void setRegistry(String registry) {
        this.registry = registry;
    }

    public String getProvider() {
        return provider;
    }

    public void setProvider(String provider) {
        this.provider = provider;
    }

    public String getDeployTarget() {
        return deployTarget;
    }

    public void setDeployTarget(String deployTarget) {
        this.deployTarget = deployTarget;
    }
}
