package com.vijay.jobtracker.entity;

import com.vijay.jobtracker.model.*;
import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;
import java.util.List;

@Document(collection = "jobs")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Job {

    @Id
    private String id;

    private String userId; // from JWT

    private String company;
    private String role;
    private String jobLink;

    private JobStatus status;
    private Priority priority;

    private String notes;
    private LocalDate appliedDate;
    private List<Interview> interviews;
    private Rejection rejection;

    private List<StatusHistory> statusHistory;
    private String description;

    private Integer matchPercentage;
    private List<String> matchedSkills;
    private List<String> missingSkills;

}
