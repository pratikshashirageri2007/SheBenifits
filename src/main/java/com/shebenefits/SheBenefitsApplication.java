package com.shebenefits;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class SheBenefitsApplication {

    public static void main(String[] args) {

        SpringApplication.run(
            SheBenefitsApplication.class, args
        );

        System.out.println("SheBenefits Application Started Successfully!");
    }
}
