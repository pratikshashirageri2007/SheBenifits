package com.shebenefits.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "schemes")
public class Scheme {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(length = 2000)
    private String description;

    private String category;

    private String state;

    @Column(length = 2000)
    private String eligibility;

    @Column(length = 2000)
    private String benefits;

    private String officialUrl;

    private LocalDate lastVerified;

    public Scheme() {
    }

    public Scheme(String name, String description,
                  String category, String state,
                  String eligibility, String benefits,
                  String officialUrl, LocalDate lastVerified) {

        this.name = name;
        this.description = description;
        this.category = category;
        this.state = state;
        this.eligibility = eligibility;
        this.benefits = benefits;
        this.officialUrl = officialUrl;
        this.lastVerified = lastVerified;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getEligibility() {
        return eligibility;
    }

    public void setEligibility(String eligibility) {
        this.eligibility = eligibility;
    }

    public String getBenefits() {
        return benefits;
    }

    public void setBenefits(String benefits) {
        this.benefits = benefits;
    }

    public String getOfficialUrl() {
        return officialUrl;
    }

    public void setOfficialUrl(String officialUrl) {
        this.officialUrl = officialUrl;
    }

    public LocalDate getLastVerified() {
        return lastVerified;
    }

    public void setLastVerified(LocalDate lastVerified) {
        this.lastVerified = lastVerified;
    }
}
