package com.shiv.resumebuilderapi.service;

import com.shiv.resumebuilderapi.dto.AuthResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.shiv.resumebuilderapi.util.AppConstants.PREMIUM;

@Service
@RequiredArgsConstructor
@Slf4j
public class TemplateService {

    private final AuthService authService;

    public Map<String,Object>getTemplates(Object principal){
//        get the current profile
        AuthResponse authResponse = authService.getProfile(principal);
//        get the available templates based on subscription
        List<String> availableTemplates;

        Boolean isPremium = PREMIUM.equalsIgnoreCase(authResponse.getSubscriptionPlan());
        if(isPremium == true){
            availableTemplates = List.of("01","02","03");
        }else{
            availableTemplates = List.of("01");
        }
//        add the data into map
        Map<String,Object> restrictions = new HashMap<>();
        restrictions.put("availableTemplates",availableTemplates);
        restrictions.put("allTemplates",List.of("01","02","03"));
        restrictions.put("subscriptionPlan",authResponse.getSubscriptionPlan());
        restrictions.put("isPremium",isPremium);
//        return the result
        return restrictions;
    }

}
