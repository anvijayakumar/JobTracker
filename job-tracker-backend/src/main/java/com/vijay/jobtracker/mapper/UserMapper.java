package com.vijay.jobtracker.mapper;

import com.vijay.jobtracker.dto.UserResponse;
import com.vijay.jobtracker.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public UserResponse mapToResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .gender(user.getGender())
                .designation(user.getDesignation())
                .location(user.getLocation())
                .build();
    }
}
