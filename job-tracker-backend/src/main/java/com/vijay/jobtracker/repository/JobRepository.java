package com.vijay.jobtracker.repository;

import com.vijay.jobtracker.entity.Job;
import com.vijay.jobtracker.model.JobStatus;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface JobRepository extends MongoRepository<Job, String> {

    List<Job> findByUserId(String userId);
    Optional<Job> findByIdAndUserId(String id, String userId);
    long countByUserId(String userId);
    long countByUserIdAndStatus(String userId, JobStatus status);
}
