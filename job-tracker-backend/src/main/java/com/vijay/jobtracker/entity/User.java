package com.vijay.jobtracker.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

        @Id
        private String id;

        private String username;
        private String email;
        private String password;

        private String gender;
        private String designation;
        private String location;

        private boolean emailVerified;
        private String resetToken;

        private LocalDateTime createdAt;

        private String resumeUrl;
        private String resumeText;

}
