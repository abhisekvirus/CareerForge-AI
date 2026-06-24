package com.careerforge.backend.controller;

import com.careerforge.backend.model.User;
import com.careerforge.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email already in use"));
        }
        user.setRole("STUDENT"); // Default role
        User savedUser = userRepository.save(user);
        
        // Mock JWT Token for MVP
        String token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mockToken_" + savedUser.getId();
        return ResponseEntity.ok(Map.of("token", token, "user", savedUser));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isPresent() && userOpt.get().getPassword().equals(password)) {
            User user = userOpt.get();
            String token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mockToken_" + user.getId();
            return ResponseEntity.ok(Map.of("token", token, "user", user));
        }

        return ResponseEntity.status(401).body(Map.of("message", "Invalid credentials"));
    }
}
