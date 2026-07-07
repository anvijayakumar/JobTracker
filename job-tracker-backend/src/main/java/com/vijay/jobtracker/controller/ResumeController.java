package com.vijay.jobtracker.controller;

import com.vijay.jobtracker.dto.ResumeMatchRequest;
import com.vijay.jobtracker.dto.ResumeMatchResponse;
import com.vijay.jobtracker.service.ResumeMatchingService;
import com.vijay.jobtracker.service.ResumeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/resume")
@RequiredArgsConstructor
public class ResumeController {

    private final ResumeService resumeService;
    private final ResumeMatchingService resumeMatchingService;

    @GetMapping
    public ResponseEntity<Map<String, String>> getResume(
            @AuthenticationPrincipal String userId
    ) {

        return ResponseEntity.ok(
                resumeService.getResume(userId)
        );
    }

    @DeleteMapping
    public ResponseEntity<Map<String, String>> deleteResume(@AuthenticationPrincipal String userId
    ) throws IOException {
        return ResponseEntity.ok(resumeService.deleteResume(userId));
    }

    // create
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Map<String, String>> uploadResume(@RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal String userId) throws IOException {
        return ResponseEntity.ok(resumeService.uploadResume(file, userId));
    }

    @PostMapping("/match")
    public ResponseEntity<ResumeMatchResponse> matchResume(@RequestBody ResumeMatchRequest request,
            @AuthenticationPrincipal String userId) {
        return ResponseEntity.ok(resumeMatchingService.matchResume(userId, request.getJobDescription())
        );
    }

    @PostMapping("/match/{jobId}")
    public ResponseEntity<ResumeMatchResponse> matchJob(@PathVariable String jobId,
            @AuthenticationPrincipal String userId) {
        return ResponseEntity.ok(resumeMatchingService.matchJob(userId, jobId));
    }
}