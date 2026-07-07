package com.vijay.jobtracker.service;

import com.vijay.jobtracker.dto.UpdateUserRequest;
import com.vijay.jobtracker.dto.UserResponse;
import com.vijay.jobtracker.entity.User;
import com.vijay.jobtracker.exception.ResourceNotFoundException;
import com.vijay.jobtracker.mapper.UserMapper;
import com.vijay.jobtracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    @Value("${file.upload-dir}")
    private String uploadDir;

    // GET ALL USERS
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(userMapper::mapToResponse)
                .toList();
    }

    // GET SINGLE USER
    public UserResponse getUserById(String id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return userMapper.mapToResponse(user);
    }

    // UPDATE USER
    public UserResponse updateUser(String id, UpdateUserRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setUsername(request.getUsername());
        user.setGender(request.getGender());
        user.setDesignation(request.getDesignation());
        user.setLocation(request.getLocation());
        userRepository.save(user);
        return userMapper.mapToResponse(user);
    }

    // DELETE USER
    public void deleteUser(String id) {
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("User not found");
        }
        userRepository.deleteById(id);
    }

}