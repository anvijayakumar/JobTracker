package com.vijay.jobtracker.service;

import com.vijay.jobtracker.dto.ResumeMatchResponse;
import com.vijay.jobtracker.entity.Job;
import com.vijay.jobtracker.entity.User;
import com.vijay.jobtracker.exception.BadRequestException;
import com.vijay.jobtracker.exception.ResourceNotFoundException;
import com.vijay.jobtracker.repository.JobRepository;
import com.vijay.jobtracker.repository.UserRepository;
import com.vijay.jobtracker.util.SkillsDatabase;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class ResumeMatchingService {

    private final UserRepository userRepository;
    private final JobRepository jobRepository;

    public ResumeMatchResponse matchResume(String userId, String jobDescription) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        String resumeText = validateResume(user);
        if (jobDescription == null || jobDescription.isBlank()) {
            throw new BadRequestException("Job description is required");
        }
        return calculateMatch(resumeText, normalizeText(jobDescription));
    }

    public ResumeMatchResponse matchJob(String userId, String jobId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));

        validateJobOwnership(job, userId);
        String resumeText = validateResume(user);

        if (job.getDescription() == null || job.getDescription().isBlank()) {
            throw new BadRequestException("Job description is missing");
        }

        ResumeMatchResponse response = calculateMatch(resumeText, normalizeText(job.getDescription()));
        job.setMatchPercentage(response.getMatchPercentage());
        job.setMatchedSkills(response.getMatchedSkills());
        job.setMissingSkills(response.getMissingSkills());
        jobRepository.save(job);
        return response;
    }

    private void validateJobOwnership(Job job, String userId) {
        if (!job.getUserId().equals(userId)) {
            throw new BadRequestException("Access denied");
        }
    }

    private String normalizeText(String text) {
        return text
                .toLowerCase()
                .replaceAll("[^a-zA-Z0-9\\s]", " ")
                .replaceAll("\\s+", " ")
                .trim();
    }

    private ResumeMatchResponse calculateMatch(String resumeText, String normalizedJobDescription) {

        Set<String> matchedSkills = new HashSet<>();
        Set<String> missingSkills = new HashSet<>();

        int matchedWeight = 0;
        int totalWeight = 0;

        for (Map.Entry<String, Integer> entry : SkillsDatabase.SKILLS.entrySet()) {

            String skill = entry.getKey();
            int weight = entry.getValue();
            boolean existsInJob = normalizedJobDescription.contains(skill);

            if (!existsInJob) {
                continue;
            }
            totalWeight += weight;
            if (resumeText.contains(skill)) {
                matchedSkills.add(skill);
                matchedWeight += weight;
            } else {
                missingSkills.add(skill);
            }
        }

        int matchPercentage = 0;
        if (totalWeight > 0) {
            matchPercentage = (matchedWeight * 100) / totalWeight;
        }

        return ResumeMatchResponse.builder()
                .matchPercentage(matchPercentage)
                .matchedSkills(new ArrayList<>(matchedSkills))
                .missingSkills(new ArrayList<>(missingSkills))
                .build();
    }

    public void refreshAllJobMatches(String userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String resumeText;
        try {
            resumeText = validateResume(user);
        } catch (BadRequestException ex) {
            return;
        }
        List<Job> jobs = jobRepository.findByUserId(userId);
        for (Job job : jobs) {
            if (job.getDescription() == null || job.getDescription().isBlank()) {
                continue;
            }

            ResumeMatchResponse response = calculateMatch(resumeText, normalizeText(job.getDescription()));
            job.setMatchPercentage(response.getMatchPercentage());
            job.setMatchedSkills(response.getMatchedSkills());
            job.setMissingSkills(response.getMissingSkills());
        }
        jobRepository.saveAll(jobs);
    }

    public void clearAllJobMatches(String userId) {
        List<Job> jobs = jobRepository.findByUserId(userId);
        for (Job job : jobs) {
            job.setMatchPercentage(null);
            job.setMatchedSkills(null);
            job.setMissingSkills(null);
        }
        jobRepository.saveAll(jobs);
    }

    private String validateResume(User user) {
        if (user.getResumeUrl() == null || user.getResumeUrl().isBlank()) {
            throw new BadRequestException("Resume not uploaded");
        }
        String resumeText = user.getResumeText();
        if (resumeText == null || resumeText.isBlank()) {
            throw new BadRequestException("Resume text not available");
        }
        return resumeText;
    }

}