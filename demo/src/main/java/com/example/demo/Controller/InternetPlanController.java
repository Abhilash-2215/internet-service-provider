package com.example.demo.Controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Model.InternetPlan;
import com.example.demo.Service.InternetPlanService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/internet-plans")
@CrossOrigin(origins = "*")
public class InternetPlanController {

    private final InternetPlanService service;

    public InternetPlanController(InternetPlanService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<InternetPlan> createPlan(@Valid @RequestBody InternetPlan plan) {
        InternetPlan created = service.createPlan(plan);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping
    public ResponseEntity<List<InternetPlan>> getAllPlans() {
        return ResponseEntity.ok(service.getAllPlans());
    }

    @GetMapping("/{id}")
    public ResponseEntity<InternetPlan> getPlanById(@PathVariable Long id) {
        return service.getPlanById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<InternetPlan> updatePlan(
            @PathVariable Long id,
            @Valid @RequestBody InternetPlan plan) {

        return service.updatePlan(id, plan)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deletePlan(@PathVariable Long id) {
        if (service.deletePlan(id)) {
            return ResponseEntity.ok("Internet plan deleted successfully");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Internet plan not found");
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidationErrors(MethodArgumentNotValidException ex) {
        Map<String, String> fieldErrors = new HashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(error ->
                fieldErrors.put(error.getField(), error.getDefaultMessage()));

        Map<String, Object> body = new HashMap<>();
        body.put("message", "Validation failed");
        body.put("errors", fieldErrors);
        return ResponseEntity.badRequest().body(body);
    }
}