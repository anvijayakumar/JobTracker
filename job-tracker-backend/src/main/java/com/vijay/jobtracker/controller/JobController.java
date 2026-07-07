package com.vijay.jobtracker.controller;

import com.vijay.jobtracker.dto.*;
import com.vijay.jobtracker.entity.Job;
import com.vijay.jobtracker.service.JobService;
import com.vijay.jobtracker.service.ResumeMatchingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobService jobService;

    @PostMapping
    public Job createJob(@RequestBody Job job, @AuthenticationPrincipal String userId) {
        job.setUserId(userId);
        return jobService.createJob(job);
    }

    @GetMapping
    public List<Job> getJobs(@AuthenticationPrincipal String userId) {
        return jobService.getJobsByUser(userId);
    }

    @GetMapping("/{id}")
    public Job getJob(@PathVariable String id, @AuthenticationPrincipal String userId) {
        return jobService.getJobById(id, userId);
    }

    @PutMapping("/{id}")
    public Job updateJob(@PathVariable String id, @RequestBody Job job,
                         @AuthenticationPrincipal String userId) {
        return jobService.updateJob(id, job, userId);
    }

    @DeleteMapping("/{id}")
    public void deleteJob(@PathVariable String id,
                          @AuthenticationPrincipal String userId) {
        jobService.deleteJob(id, userId);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Map<String, Object>> updateStatus(@PathVariable String id, @RequestBody UpdateStatusRequest request,
            @AuthenticationPrincipal String userId) {
        Job updatedJob = jobService.updateJobStatus(id, userId, request.getStatus());
        return ResponseEntity.ok(
                Map.of(
                        "id", updatedJob.getId(),
                        "status", updatedJob.getStatus()
                )
        );
    }

    // Add Interview Round
    @PostMapping("/{id}/interviews")
    public Job addInterview(@PathVariable String id, @RequestBody AddInterviewRequest request,
            @AuthenticationPrincipal String userId) {
        return jobService.addInterview(id, userId, request);
    }


    // Update Interview Round
    @PatchMapping("/{jobId}/interviews/{interviewId}")
    public Job updateInterview(@PathVariable String jobId, @PathVariable String interviewId,
            @RequestBody UpdateInterviewRequest request, @AuthenticationPrincipal String userId) {

        return jobService.updateInterview(
                jobId,
                interviewId,
                userId,
                request
        );
    }


    // Add Rejection Details
    @PatchMapping("/{id}/rejection")
    public Job addRejection(@PathVariable String id, @RequestBody RejectionRequest request,
            @AuthenticationPrincipal String userId) {
        return jobService.addRejection(id, userId, request);
    }

    @GetMapping("/analytics")
    public JobAnalyticsResponse getAnalytics(@AuthenticationPrincipal String userId) {
        return jobService.getAnalytics(userId);
    }

}

