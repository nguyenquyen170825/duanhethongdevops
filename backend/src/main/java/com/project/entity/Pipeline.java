package com.project.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "pipelines")
public class Pipeline {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "pipeline_id")
    private Integer pipelineId;

    @Column(name = "project_id", nullable = false)
    private Long projectId;

    @Column(name = "pipeline_name", nullable = false)
    private String pipelineName;

    @Column(name = "pipeline_template")
    private String pipelineTemplate;

    @Column(name = "build_tool")
    private String buildTool;

    @Column(name = "registry")
    private String registry;

    @Column(name = "pipeline_status")
    private String pipelineStatus = "ACTIVE";

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    // ===== Getters & Setters =====

    public Integer getPipelineId() { return pipelineId; }
    public void setPipelineId(Integer pipelineId) { this.pipelineId = pipelineId; }

    public Long getProjectId() { return projectId; }
    public void setProjectId(Long projectId) { this.projectId = projectId; }

    public String getPipelineName() { return pipelineName; }
    public void setPipelineName(String pipelineName) { this.pipelineName = pipelineName; }

    public String getPipelineTemplate() { return pipelineTemplate; }
    public void setPipelineTemplate(String pipelineTemplate) { this.pipelineTemplate = pipelineTemplate; }

    public String getBuildTool() { return buildTool; }
    public void setBuildTool(String buildTool) { this.buildTool = buildTool; }

    public String getRegistry() { return registry; }
    public void setRegistry(String registry) { this.registry = registry; }

    public String getPipelineStatus() { return pipelineStatus; }
    public void setPipelineStatus(String pipelineStatus) { this.pipelineStatus = pipelineStatus; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
