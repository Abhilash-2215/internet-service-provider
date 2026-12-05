package com.example.demo.DAO;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Component;

import com.example.demo.Model.InternetPlan;
import com.example.demo.Repository.InternetPlanRepository;

@Component
public class InternetPlanDAO {

    public final InternetPlanRepository repository;

    public InternetPlanDAO(InternetPlanRepository repository) {
        this.repository = repository;
    }

    public InternetPlan createPlan(InternetPlan plan) {
        plan.setPlanId(null);
        return repository.save(plan);
    }

    public List<InternetPlan> getAllPlans() {
        return repository.findAll();
    }

    public Optional<InternetPlan> getPlanById(Long id) {
        return repository.findById(id);
    }

    public Optional<InternetPlan> updatePlan(Long id, InternetPlan newPlan) {

        return repository.findById(id).map(plan -> {
            plan.setPlanName(newPlan.getPlanName());
            plan.setSpeedMbps(newPlan.getSpeedMbps());
            plan.setMonthlyPrice(newPlan.getMonthlyPrice());
            plan.setDataLimitGB(newPlan.getDataLimitGB());
            plan.setValidityDays(newPlan.getValidityDays());
            plan.setConnectionType(newPlan.getConnectionType());
            plan.setIsActive(newPlan.getIsActive());

            return repository.save(plan);
        });
    }

    public boolean deletePlan(Long id) {

        if (repository.existsById(id)) {
            repository.deleteById(id);
            return true;
        }

        return false;
    }
}