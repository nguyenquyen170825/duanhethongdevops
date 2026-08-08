package com.project.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

import com.project.dto.CreateProjectRequest;
import com.project.entity.Pipeline;
import com.project.entity.Project;
import com.project.entity.Repo;
import com.project.repository.PipelineRepository;
import com.project.repository.ProjectRepository;
import com.project.repository.RepoRepository;
import com.project.service.ProjectService;

import com.project.entity.Infrastructure;
import com.project.repository.InfrastructureRepository;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;

@Service
public class ProjectServiceIpml implements ProjectService {

    @Autowired
    private ProjectRepository projectRepos;
    @Autowired
    private RepoRepository repoRepos;
    @Autowired
    private PipelineRepository pipelineRepos;
    @Autowired
  private InfrastructureRepository infraRepos;

    @Override
    @Transactional // đđảmbaor tiến trình thành cong hết , chứ không đc bên a thành cong bên b
                   // khong thành công.
    public Project createProject(CreateProjectRequest request) {
        // ====Lưu project=======
        Project project = new Project();
        project.setOwnerId(request.getUserId());
        project.setProjectName(request.getProjectName());
        project.setDescription(request.getDescription());
        if (request.getVisibility() != null) {
            project.setVisibility(request.getVisibility());
        } else {
            project.setVisibility("Private");
        }
        project.setProjectStatus("Active");
        project.setEnvironment("Development");
        project.setVersion("v1.0.0");
        project.setProjectKey(request.getProjectKey());
        project = projectRepos.save(project);
        // =====lưu repos=======
        Repo repo = new Repo();
        repo.setProjectId(project.getProjectId());
        repo.setRepoName(request.getProjectName());
        if (request.getRepoType() != null) {
            repo.setProvider(request.getRepoType().toUpperCase());
        } else {
            repo.setProvider("GITHUB");
        }

        // Tạo URL demo cho repository
        String repoUrl = "https://" + repo.getProvider().toLowerCase() + ".com/"
                + (request.getProjectKey() != null ? request.getProjectKey() : request.getProjectName());
        repo.setRepositoryUrl(repoUrl);
        repo.setDefaultBranch(request.getBranch() != null ? request.getBranch() : "main");
        repo.setIsConnected(true);
        repo.setRepoType(request.getRepoType());
        repo.setGitignoreTemplate(request.getGitignore());
        repo.setInitReadme(request.isInitReadme());
        repo.setInitGitignore(request.isInitGitignore());
        repo.setInitLicense(request.isInitLicense());

        repoRepos.save(repo);
        // 3. Nếu bật CI/CD, khởi tạo Pipeline
        if (request.isEnableCICD()) {
            Pipeline pipeline = new Pipeline();
            pipeline.setProjectId(project.getProjectId());
            pipeline.setPipelineName(request.getProjectName() + "-pipeline");
            pipeline.setPipelineStatus("ACTIVE");
            pipeline.setPipelineTemplate(request.getPipelineTemplate());
            pipeline.setBuildTool(request.getBuildTool());
            pipeline.setRegistry(request.getRegistry());

            pipelineRepos.save(pipeline);
        }

        // 4. Khởi tạo Infrastructure
        Infrastructure infra = new Infrastructure();
        infra.setProjectId(project.getProjectId());
        infra.setProvider(request.getProvider());
        infra.setDeployTarget(request.getDeployTarget());
        infraRepos.save(infra);

        return project;
    }
    @Override
    public List<Project> getAllProject(){
        return projectRepos.findAll();
    }

}
