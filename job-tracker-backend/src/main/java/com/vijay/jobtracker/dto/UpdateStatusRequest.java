package com.vijay.jobtracker.dto;

import com.vijay.jobtracker.model.JobStatus;
import lombok.Data;

@Data
public class UpdateStatusRequest {
    private JobStatus status;
}
