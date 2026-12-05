package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.Model.InternetPlan;

public interface InternetPlanRepository extends JpaRepository<InternetPlan, Long> {

}