package com.project.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.project.entity.Infrastructure;

@Repository
public interface InfrastructureRepository extends JpaRepository<Infrastructure, Long> {
}
