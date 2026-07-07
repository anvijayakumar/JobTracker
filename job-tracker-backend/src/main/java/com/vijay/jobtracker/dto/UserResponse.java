package com.vijay.jobtracker.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserResponse {

    private String id;
    private String username;
    private String email;
    private String gender;
    private String designation;
    private String location;
}