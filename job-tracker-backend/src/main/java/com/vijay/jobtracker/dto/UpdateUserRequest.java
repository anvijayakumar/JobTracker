package com.vijay.jobtracker.dto;

import lombok.Data;

@Data
public class UpdateUserRequest {
    private String username;
    private String gender;
    private String designation;
    private String location;
}
