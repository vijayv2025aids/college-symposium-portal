
package com.wyntrix.symposium.service;

import com.wyntrix.symposium.entity.User;
import com.wyntrix.symposium.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User registerUser(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    
    public User loginUser(String email, String password) {

    User user = userRepository.findByEmail(email)
            .orElse(null);

    if (user == null) {
        throw new RuntimeException("Invalid email or password!");
    }

    if (passwordEncoder.matches(password, user.getPassword())) {
        return user;
    }

    throw new RuntimeException("Invalid email or password!");
}
}
