package com.shiv.resumebuilderapi.controller;

import com.razorpay.RazorpayException;
import com.shiv.resumebuilderapi.document.Payment;
import com.shiv.resumebuilderapi.exception.ResourceExistsException;
import com.shiv.resumebuilderapi.service.PaymentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Objects;

import static com.shiv.resumebuilderapi.util.AppConstants.PREMIUM;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/payment")
@Slf4j
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/create-order")
    public ResponseEntity<?> createOrder(@RequestBody Map<String,String>request,
                                         Authentication authentication) throws RazorpayException {
//        validate the request
        String planType = request.get("planType");
        if(!PREMIUM.equalsIgnoreCase(planType)){
            return ResponseEntity.badRequest().body(Map.of("message","Invalid plan type"));

        }
//        call the service method
        Payment payment= paymentService.createOrder(authentication.getPrincipal(),planType);

//        prepare the response object
        Map<String, Object> response = Map.of(
                "orderId",payment.getRazorpayOrderId(),
                "amount",payment.getAmount(),
                "currency",payment.getCurrency(),
                "receipt",payment.getReceipt()
        );
//        return the response
        return ResponseEntity.ok(response);
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verifyPayment(@RequestBody Map<String,String>request) throws RazorpayException {
//        validate the request
        String razorpayOrderId = request.get("razorpay_order_id");
        String razorpayPaymentId = request.get("razorpay_payment_id");
        String razorpaySignature = request.get("razorpay_signature");
        if(Objects.isNull(razorpayOrderId) || Objects.isNull(razorpayPaymentId) || Objects.isNull(razorpaySignature)){
            return ResponseEntity.badRequest().body(Map.of("message","Missing required payment parameters"));

        }
//        call the service method
        boolean isValid  = paymentService.verifyPayment(razorpayOrderId,razorpayPaymentId,razorpaySignature);
//        return the response
        if(isValid){
            return ResponseEntity.ok(Map.of("message","Payment verified successfully","status","success"));
        }else{
            return ResponseEntity.badRequest().body(Map.of("message","Payment verification failed"));
        }
    }

    @GetMapping("/history")
    public ResponseEntity<?>gatePaymentHistory(Authentication authentication){
//        call the service method
        List<Payment> payments= paymentService.getUserPayments(authentication.getPrincipal());
//         return the response
        return ResponseEntity.ok(payments);

    }

    @GetMapping("/order/{orderId}")
    public ResponseEntity<?>getOrderDetails(@PathVariable String orderId){
//        call the service method
        Payment paymentDetails = paymentService.getPaymentDetails(orderId);

//        return the response
        return ResponseEntity.ok(paymentDetails);
    }


}
