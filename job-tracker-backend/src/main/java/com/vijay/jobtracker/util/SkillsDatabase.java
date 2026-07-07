package com.vijay.jobtracker.util;

import java.util.Map;

public class SkillsDatabase {

    public static final Map<String, Integer> SKILLS =
            Map.ofEntries(

                    Map.entry("java", 3),
                    Map.entry("spring", 2),
                    Map.entry("spring boot", 3),
                    Map.entry("microservices", 3),
                    Map.entry("docker", 2),
                    Map.entry("kubernetes", 2),
                    Map.entry("aws", 2),
                    Map.entry("kafka", 2),
                    Map.entry("mysql", 2),
                    Map.entry("mongodb", 2),
                    Map.entry("jwt", 1),
                    Map.entry("hibernate", 1),
                    Map.entry("git", 1),
                    Map.entry("maven", 1),
                    Map.entry("react", 1),
                    Map.entry("angular", 1)
            );

    private SkillsDatabase() {
    }
}