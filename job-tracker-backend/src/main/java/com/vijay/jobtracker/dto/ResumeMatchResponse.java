package com.vijay.jobtracker.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class ResumeMatchResponse {

    private int matchPercentage;
    private List<String> matchedSkills;
    private List<String> missingSkills;
}