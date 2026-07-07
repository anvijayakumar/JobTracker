package com.vijay.jobtracker.model;

import lombok.*;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StatusHistory {

    private JobStatus fromStatus;
    private JobStatus toStatus;
    private LocalDateTime changedAt;
}
