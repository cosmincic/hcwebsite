package ro.p6eppm.reports.controller;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import ro.p6eppm.reports.service.EmailService;
import ro.p6eppm.reports.service.VerificationService;

@RestController
@RequestMapping("/profile")
public class AuthController {

    private final EmailService emailService;
    private final VerificationService verificationService;

    public AuthController(EmailService emailService, VerificationService verificationService) {
        this.emailService = emailService;
        this.verificationService = verificationService;
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(Authentication authentication, HttpSession session) {
        System.out.println("LOGIN SESSION ID: " + session.getId());
        
        String code = verificationService.generateCode(authentication.getName());
        emailService.sendTokenMail(code, authentication.getName());

        return ResponseEntity.ok("Verification code sent.");
    }

    @PostMapping("/verify-code")
    public ResponseEntity<String> verifyCode(
            @RequestParam String code,
            HttpSession session,
            Authentication authentication) {
        
        System.out.println("VERIFY SESSION ID: " + session.getId());
        
        // Verify the code matches
        boolean valid = verificationService.verifyCode(authentication.getName(), code);

        if (!valid) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid verification code");
        }

        // Set session attribute
        session.setAttribute("VERIFIED", true);
        session.setAttribute("USER_EMAIL", authentication.getName());
        
        System.out.println("Session verified for user: " + authentication.getName());

        return ResponseEntity.ok("Code verified successfully");
    }

    @GetMapping("/me")
    public ResponseEntity<?> getUserProfile(HttpSession session, Authentication authentication) {
        System.out.println("GET PROFILE SESSION ID: " + session.getId());
        
        Boolean verified = (Boolean) session.getAttribute("VERIFIED");
        
        if (!Boolean.TRUE.equals(verified)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Session not verified");
        }

        String email = (String) session.getAttribute("USER_EMAIL");
        
        return ResponseEntity.ok(new UserProfileResponse(email, authentication.getName()));
    }

    // Simple DTO for user profile response
    static class UserProfileResponse {
        private String email;
        private String username;

        public UserProfileResponse(String email, String username) {
            this.email = email;
            this.username = username;
        }

        public String getEmail() {
            return email;
        }

        public String getUsername() {
            return username;
        }
    }
}
