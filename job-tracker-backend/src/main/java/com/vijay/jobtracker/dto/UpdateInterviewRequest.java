package com.vijay.jobtracker.dto;

import com.vijay.jobtracker.model.InterviewResult;
import lombok.Data;

import java.time.LocalDate;

@Data
public class UpdateInterviewRequest {

    private String roundName;

    private LocalDate date;

    private String feedback;

    private InterviewResult result;
}
