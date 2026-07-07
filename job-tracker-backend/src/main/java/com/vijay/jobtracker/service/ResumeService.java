package com.vijay.jobtracker.service;

import com.vijay.jobtracker.entity.User;
import com.vijay.jobtracker.exception.BadRequestException;
import com.vijay.jobtracker.exception.ResourceNotFoundException;
import com.vijay.jobtracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.*;
import java.nio.file.*;
import java.util.*;

@Service
@RequiredArgsConstructor
public class ResumeService {

    private final UserRepository userRepository;
    private final ResumeTextExtractorService resumeTextExtractorService;
    private final ResumeMatchingService resumeMatchingService;

    @Value("${file.upload-dir}")
    private String uploadDir;

    public Map<String, String> getResume(
            String userId
    ) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "The user not found"
                        )
                );

        return Map.of(
                "resumeUrl",
                user.getResumeUrl() == null
                        ? ""
                        : user.getResumeUrl()
        );
    }

    // UPLOAD RESUME
    public Map<String, String> uploadResume(MultipartFile file, String userId)
            throws IOException {validateResume(file);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        createUploadDirectory();
        deleteExistingResume(user);
        String fileName = generateFileName();
        Path path = Paths.get(uploadDir, fileName);

        Files.copy(file.getInputStream(), path);
        String extractedText = resumeTextExtractorService.extractText(path.toFile()
        );
        String resumeUrl = "/uploads/resumes/" + fileName;

        user.setResumeUrl(resumeUrl);
        user.setResumeText(extractedText);
        userRepository.save(user);

        resumeMatchingService
                .refreshAllJobMatches(userId);

        return Map.of(
                "message",
                "Resume uploaded successfully",
                "resumeUrl",
                resumeUrl
        );
    }

    // DELETE RESUME
    public Map<String, String> deleteResume(String userId) throws IOException {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String resumeUrl = user.getResumeUrl();
        if (resumeUrl == null || resumeUrl.isBlank()) {
            throw new BadRequestException("Resume not found");
        }

        String fileName = Paths.get(resumeUrl).getFileName().toString();

        Path filePath = Paths.get(uploadDir, fileName);
        Files.deleteIfExists(filePath);
        user.setResumeUrl(null);
        userRepository.save(user);
        resumeMatchingService
                .clearAllJobMatches(userId);
        return Map.of(
                "message",
                "Resume deleted successfully"
        );
    }

    // CREATE DIRECTORY
    private void createUploadDirectory() {
        File directory = new File(uploadDir);
        if (!directory.exists() && !directory.mkdirs()) {
            throw new RuntimeException("Failed to create upload directory"
            );
        }
    }

    // DELETE OLD RESUME
    private void deleteExistingResume(User user) throws IOException {

        String existingResumeUrl =
                user.getResumeUrl();

        if (existingResumeUrl == null ||
                existingResumeUrl.isBlank()) {
            return;
        }

        String oldFileName = Paths.get(existingResumeUrl)
                .getFileName()
                .toString();

        Path oldFilePath = Paths.get(
                uploadDir,
                oldFileName
        );

        Files.deleteIfExists(oldFilePath);
    }

    // GENERATE UNIQUE FILE NAME
    private String generateFileName() {
        return UUID.randomUUID() + ".pdf";
    }

    // VALIDATE RESUME
    private void validateResume(MultipartFile file) {
        if (file.isEmpty()) {
            throw new BadRequestException("File is empty");
        }
        if (!"application/pdf".equals(file.getContentType())) {
            throw new BadRequestException("Only PDF files allowed");
        }
        long maxSize = 5L * 1024 * 1024;
        if (file.getSize() > maxSize) {
            throw new BadRequestException("File size exceeds 5MB");
        }
    }

}