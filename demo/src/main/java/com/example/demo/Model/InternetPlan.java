package com.example.demo.Model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

@Entity
@Table(name = "internet_plans")
public class InternetPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long planId;

    @NotBlank(message = "Plan name is required")
    private String planName;

    @NotNull(message = "Speed is required")
    @Positive(message = "Speed must be greater than 0")
    private Integer speedMbps;

    @NotNull(message = "Monthly price is required")
    @Positive(message = "Monthly price must be greater than 0")
    private Double monthlyPrice;

    @NotNull(message = "Data limit is required")
    @Positive(message = "Data limit must be greater than 0")
    private Integer dataLimitGB;

    @NotNull(message = "Validity days is required")
    @Positive(message = "Validity days must be greater than 0")
    private Integer validityDays;

    @NotBlank(message = "Connection type is required")
    private String connectionType;

    @NotNull(message = "Active status is required")
    private Boolean isActive;

    public Long getPlanId() {
        return planId;
    }

    public void setPlanId(Long planId) {
        this.planId = planId;
    }

    public String getPlanName() {
        return planName;
    }

    public void setPlanName(String planName) {
        this.planName = planName;
    }

    public Integer getSpeedMbps() {
        return speedMbps;
    }

    public void setSpeedMbps(Integer speedMbps) {
        this.speedMbps = speedMbps;
    }

    public Double getMonthlyPrice() {
        return monthlyPrice;
    }

    public void setMonthlyPrice(Double monthlyPrice) {
        this.monthlyPrice = monthlyPrice;
    }

    public Integer getDataLimitGB() {
        return dataLimitGB;
    }

    public void setDataLimitGB(Integer dataLimitGB) {
        this.dataLimitGB = dataLimitGB;
    }

    public Integer getValidityDays() {
        return validityDays;
    }

    public void setValidityDays(Integer validityDays) {
        this.validityDays = validityDays;
    }

    public String getConnectionType() {
        return connectionType;
    }

    public void setConnectionType(String connectionType) {
        this.connectionType = connectionType;
    }

    public Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }
}