package com.shiv.resumebuilderapi.service;

import com.shiv.resumebuilderapi.document.Resume;
import com.shiv.resumebuilderapi.dto.AuthResponse;
import com.shiv.resumebuilderapi.dto.CreateResumeRequest;
import com.shiv.resumebuilderapi.repository.ResumeRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.coyote.Response;
import org.jspecify.annotations.Nullable;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class ResumeService {

    private final ResumeRepository resumeRepository;
    private final AuthService authService;

    public Resume createResume(CreateResumeRequest request, Object principalObject) {

//        create resume object
        Resume newResume = new Resume();

//        get the current profile
        AuthResponse response= authService.getProfile(principalObject);
//        update the resume object
        newResume.setUserId(response.getId());
        newResume.setTitle(request.getTitle());
//        set the default data for resume
         setDefaultResumeData(newResume);

//        save the resume data
        return resumeRepository.save(newResume);

    }

    private void setDefaultResumeData(Resume newResume) {

        newResume.setProfileInfo(new Resume.ProfileInfo());
        newResume.setContactInfo(new Resume.ContactInfo());
        newResume.setWorkExperience(new ArrayList<>());
        newResume.setEducation(new ArrayList<>());
        newResume.setSkills(new ArrayList<>());
        newResume.setProjects(new ArrayList<>());
        newResume.setCertifications(new ArrayList<>());
        newResume.setLanguages(new ArrayList<>());
        newResume.setInterests(new ArrayList<>());
    }

    public List<Resume> getUserResumes(@Nullable Object principal) {
//        get the current profile
        AuthResponse response = authService.getProfile(principal);

//        call the repository method
        List<Resume> resumes = resumeRepository.findByUserIdOrderByUpdatedAtDesc(response.getId());
//        return results
        return resumes;

    }

    public Resume getResumeById(String resumeId,Object principal) {
//        get the current profile
        AuthResponse response = authService.getProfile(principal);
//        call the repository finder method
        Resume existingResume = resumeRepository.findByUserIdAndId(response.getId(),resumeId)
                .orElseThrow(()-> new RuntimeException("Resume not found"));

//        return the result
        return existingResume;
    }

    public Resume updateResume(String resumeId, Resume updatedData,Object principal) {
//        get the current profile
        AuthResponse response = authService.getProfile(principal);
        //call the repository finder method
        Resume existingResume = resumeRepository.findByUserIdAndId(response.getId(),resumeId)
                .orElseThrow(()->new RuntimeException("Resume not found"));
//        update the new data
        existingResume.setTitle(updatedData.getTitle());
        existingResume.setThumbnailLink(updatedData.getThumbnailLink());
        existingResume.setTemplate(updatedData.getTemplate());
        existingResume.setProfileInfo(updatedData.getProfileInfo());
        existingResume.setContactInfo(updatedData.getContactInfo());
        existingResume.setWorkExperience(updatedData.getWorkExperience());
        existingResume.setEducation(updatedData.getEducation());
        existingResume.setSkills(updatedData.getSkills());
        existingResume.setProjects(updatedData.getProjects());
        existingResume.setCertifications(updatedData.getCertifications());
        existingResume.setLanguages(updatedData.getLanguages());
        existingResume.setInterests(updatedData.getInterests());


//        save the details into database
        resumeRepository.save(existingResume);
//        return the result
        return existingResume;
    }

    public void deleteResume(String resumeId,Object principal) {
//        get the current profile
        AuthResponse response = authService.getProfile(principal);
//        call the repository finder method
        Resume existingResume =  resumeRepository.findByUserIdAndId(response.getId(),resumeId)
                .orElseThrow(()->new RuntimeException("Resume not found"));
        resumeRepository.delete(existingResume);

//
    }
}
