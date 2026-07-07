package com.vijay.jobtracker.dto;

import lombok.Data;

@Data
public class RejectionRequest {

    private String reason;

    private String rejectedRound;

    private String notes;
}
