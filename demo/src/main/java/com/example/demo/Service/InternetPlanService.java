
package com.example.demo.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.InternetPlanDAO;
import com.example.demo.Model.InternetPlan;

@Service
public class InternetPlanService {

    public final InternetPlanDAO dao;

    public InternetPlanService(InternetPlanDAO dao) {
        this.dao = dao;
    }

    public InternetPlan createPlan(InternetPlan plan) {
        return dao.createPlan(plan);
    }

    public List<InternetPlan> getAllPlans() {
        return dao.getAllPlans();
    }

    public Optional<InternetPlan> getPlanById(Long id) {
        return dao.getPlanById(id);
    }

    public Optional<InternetPlan> updatePlan(Long id, InternetPlan plan) {
        return dao.updatePlan(id, plan);
    }

    public boolean deletePlan(Long id) {
        return dao.deletePlan(id);
    }
}