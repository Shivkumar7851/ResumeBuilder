package com.shiv.resumebuilderapi.controller;

import com.shiv.resumebuilderapi.document.Resume;
import com.shiv.resumebuilderapi.dto.CreateResumeRequest;
import com.shiv.resumebuilderapi.service.FileUploadService;
import com.shiv.resumebuilderapi.service.ResumeService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

import static com.shiv.resumebuilderapi.util.AppConstants.*;

@RestController
@RequestMapping(RESUME)
@RequiredArgsConstructor
@Slf4j
public class ResumeController {

    private final ResumeService resumeService;
    private final FileUploadService fileUploadService;

    @PostMapping
    public ResponseEntity<?> createResume(@Valid @RequestBody CreateResumeRequest request, Authentication authentication){
//        call the service method
        Resume newResume = resumeService.createResume(request,authentication.getPrincipal());

//        return the response
        return ResponseEntity.status(HttpStatus.CREATED).body(newResume);
    }

    @GetMapping
    public ResponseEntity<?> getUserResumes(Authentication authentication){
//        call the service method
        List<Resume> resumes = resumeService.getUserResumes(authentication.getPrincipal());
//        return the response
        return ResponseEntity.ok(resumes);
    }

    @GetMapping(ID)
    public ResponseEntity<?> getResumeById(@PathVariable String id,Authentication authentication){
//        Call the service method
        Resume existingResume= resumeService.getResumeById(id,authentication.getPrincipal());

//        return the response
        return ResponseEntity.ok(existingResume);
//
    }

    @PutMapping(ID)
    public ResponseEntity<?> updateResume(@PathVariable String id,
                                          @RequestBody Resume updatedData,
                                          Authentication authentication){
//        call the service method
        Resume updatedResume= resumeService.updateResume(id,updatedData,authentication.getPrincipal());

//        return the response
        return ResponseEntity.ok(updatedResume);
    }

    @PutMapping(UPLOAD_IMAGES)
    public ResponseEntity<?> uploadResumeImages(@PathVariable String id,
                                                @RequestPart(value = "thumbnail",required=false)MultipartFile thumbnail,
                                                @RequestPart(value = "profileImage",required = false)MultipartFile profileImage,
                                                Authentication authentication) throws IOException {
//        call the service method
            Map<String,String> response = fileUploadService.uploadResumeImages(id, authentication.getPrincipal(),thumbnail,profileImage);
//        return response
            return ResponseEntity.ok(response);
    }

    @DeleteMapping(ID)
    public ResponseEntity<?> deleteResume(@PathVariable String id,
                                          Authentication authentication){
//        call the service method
        resumeService.deleteResume(id,authentication.getPrincipal());
//        return the response
         return ResponseEntity.ok(Map.of("message","resume deleted successfully"));

    }
}
