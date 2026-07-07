package com.vijay.jobtracker.model;

import lombok.*;


@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Rejection {

    private String reason;

    private String rejectedRound;

    private String notes;
}
