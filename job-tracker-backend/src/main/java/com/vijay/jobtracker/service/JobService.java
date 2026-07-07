package com.vijay.jobtracker.service;

import com.vijay.jobtracker.dto.AddInterviewRequest;
import com.vijay.jobtracker.dto.JobAnalyticsResponse;
import com.vijay.jobtracker.dto.RejectionRequest;
import com.vijay.jobtracker.dto.UpdateInterviewRequest;
import com.vijay.jobtracker.exception.ResourceNotFoundException;
import com.vijay.jobtracker.entity.Job;
import com.vijay.jobtracker.model.*;
import com.vijay.jobtracker.repository.JobRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository jobRepository;

    public Job createJob(Job job) {

        // Default status
        if (job.getStatus() == null) {
            job.setStatus(JobStatus.WISHLIST);
        }
        // Initialize history
        job.setStatusHistory(new ArrayList<>());
        // Initial transition
        job.getStatusHistory().add(
                StatusHistory.builder()
                        .fromStatus(null)
                        .toStatus(job.getStatus())
                        .changedAt(LocalDateTime.now())
                        .build()
        );

        return jobRepository.save(job);
    }

    public List<Job> getJobsByUser(String userId) {
        return jobRepository.findByUserId(userId);
    }

    public Job getJobById(String id, String userId) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        if (!job.getUserId().equals(userId)) {
            throw new ResourceNotFoundException("Unauthorized");
        }
        return job;
    }

    public Job updateJob(String id, Job updatedJob, String userId) {
        Job existing = getJobById(id, userId);

        existing.setCompany(updatedJob.getCompany());
        existing.setRole(updatedJob.getRole());
        existing.setJobLink(updatedJob.getJobLink());
        existing.setStatus(updatedJob.getStatus());
        existing.setPriority(updatedJob.getPriority());
        existing.setNotes(updatedJob.getNotes());
        existing.setAppliedDate(updatedJob.getAppliedDate());
        existing.setInterviews(updatedJob.getInterviews());
        existing.setRejection(updatedJob.getRejection());
        return jobRepository.save(existing);
    }

    public void deleteJob(String id, String userId) {
        Job job = getJobById(id, userId);
        jobRepository.delete(job);
    }

    public Job updateJobStatus(String jobId, String userId, JobStatus newStatus) {

        Job job = jobRepository.findByIdAndUserId(jobId, userId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (newStatus == null) {
            throw new IllegalArgumentException("Status cannot be null");
        }

        JobStatus currentStatus = job.getStatus();

        // No-op if same status
        if (currentStatus == newStatus) {
            return job;
        }

        // Initialize history list
        if (job.getStatusHistory() == null) {
            job.setStatusHistory(new ArrayList<>());
        }

        // Add transition (from → to)
        job.getStatusHistory().add(
                StatusHistory.builder()
                        .fromStatus(currentStatus)
                        .toStatus(newStatus)
                        .changedAt(LocalDateTime.now())
                        .build()
        );

        // Update current status
        job.setStatus(newStatus);

        return jobRepository.save(job);
    }

    public Job addInterview(String jobId, String userId, AddInterviewRequest request) {

        Job job = jobRepository.findByIdAndUserId(jobId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));

        if (job.getInterviews() == null) {
            job.setInterviews(new ArrayList<>());
        }

        Interview interview = Interview.builder()
                .id(UUID.randomUUID().toString())
                .roundName(request.getRoundName())
                .date(request.getDate())
                .feedback(request.getFeedback())
                .result(request.getResult())
                .build();

        job.getInterviews().add(interview);

        return jobRepository.save(job);
    }

    public Job addRejection(String jobId, String userId, RejectionRequest request) {

        Job job = jobRepository.findByIdAndUserId(jobId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));

        Rejection rejection = Rejection.builder()
                .reason(request.getReason())
                .rejectedRound(request.getRejectedRound())
                .notes(request.getNotes())
                .build();

        job.setRejection(rejection);

        // Initialize history if null
        if (job.getStatusHistory() == null) {
            job.setStatusHistory(new ArrayList<>());
        }

        // Track status transition
        job.getStatusHistory().add(
                StatusHistory.builder()
                        .fromStatus(job.getStatus())
                        .toStatus(JobStatus.REJECTED)
                        .changedAt(LocalDateTime.now())
                        .build()
        );

        // Update current status
        job.setStatus(JobStatus.REJECTED);

        return jobRepository.save(job);
    }

    public Job updateInterview(String jobId, String interviewId, String userId, UpdateInterviewRequest request) {

        Job job = jobRepository.findByIdAndUserId(jobId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));

        Interview interview = job.getInterviews()
                .stream()
                .filter(i -> i.getId().equals(interviewId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Interview not found"));

        if (request.getRoundName() != null) {
            interview.setRoundName(request.getRoundName());
        }

        if (request.getDate() != null) {
            interview.setDate(request.getDate());
        }

        if (request.getFeedback() != null) {
            interview.setFeedback(request.getFeedback());
        }
        if (request.getResult() != null) {

            interview.setResult(request.getResult());

            switch (request.getResult()) {

                case PENDING:
                    updateJobStatus(job, JobStatus.INTERVIEW);
                    break;

                case FAIL:
                    updateJobStatus(job, JobStatus.REJECTED);
                    break;

                case PASS:
                    // No automatic status update
                    break;
            }
        }

        return jobRepository.save(job);
    }

    public JobAnalyticsResponse getAnalytics(String userId) {
        long totalApplications = jobRepository.countByUserId(userId);
        long wishlist = jobRepository.countByUserIdAndStatus(userId, JobStatus.WISHLIST);
        long applied = jobRepository.countByUserIdAndStatus(userId, JobStatus.APPLIED);
        long interview = jobRepository.countByUserIdAndStatus(userId, JobStatus.INTERVIEW);
        long offer = jobRepository.countByUserIdAndStatus(userId, JobStatus.OFFER);
        long rejected = jobRepository.countByUserIdAndStatus(userId, JobStatus.REJECTED);

        double appliedToInterview = 0;
        if (applied > 0) {
            appliedToInterview = ((double) interview / applied) * 100;
        }
        double successRate = 0;
        if (totalApplications > 0) {
            successRate = ((double) offer / totalApplications) * 100;
        }

        return JobAnalyticsResponse.builder()
                .totalApplications(totalApplications)

                .statusCounts(Map.of(
                        "WISHLIST", wishlist,
                        "APPLIED", applied,
                        "INTERVIEW", interview,
                        "OFFER", offer,
                        "REJECTED", rejected
                ))

                .conversionRates(Map.of(
                        "appliedToInterview",
                        Math.round(appliedToInterview * 100.0) / 100.0,

                        "successRate",
                        Math.round(successRate * 100.0) / 100.0
                ))

                .build();
    }


    //helper
    private void updateJobStatus(Job job, JobStatus newStatus) {

        // Prevent duplicate status history
        if (job.getStatus() == newStatus) {
            return;
        }

        // Initialize history list
        if (job.getStatusHistory() == null) {
            job.setStatusHistory(new ArrayList<>());
        }

        // Add status transition history
        job.getStatusHistory().add(
                StatusHistory.builder()
                        .fromStatus(job.getStatus())
                        .toStatus(newStatus)
                        .changedAt(LocalDateTime.now())
                        .build()
        );

        // Update current job status
        job.setStatus(newStatus);
    }
}
