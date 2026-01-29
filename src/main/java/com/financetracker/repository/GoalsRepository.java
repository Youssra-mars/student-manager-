package com.financetracker.repository;

import com.financetracker.model.SavingsGoal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GoalsRepository extends JpaRepository<SavingsGoal, Long> {
    List<SavingsGoal> findByStatus(String status);
}
