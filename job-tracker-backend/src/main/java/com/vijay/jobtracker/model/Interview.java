package com.vijay.jobtracker.model;

import lombok.*;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Interview {

    private String id;

    private String roundName; // HR, Tech, Manager

    private LocalDate date;

    private String feedback;

    private InterviewResult result;
}