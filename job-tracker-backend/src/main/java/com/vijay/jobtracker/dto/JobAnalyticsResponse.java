package com.vijay.jobtracker.dto;

import lombok.Builder;
import lombok.Data;

import java.util.Map;

@Data
@Builder
public class JobAnalyticsResponse {

    private long totalApplications;

    private Map<String, Long> statusCounts;

    private Map<String, Double> conversionRates;
}