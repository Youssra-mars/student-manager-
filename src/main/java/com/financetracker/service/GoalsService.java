package com.financetracker.service;

import com.financetracker.model.SavingsGoal;
import com.financetracker.repository.GoalsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class GoalsService {

    @Autowired
    private GoalsRepository goalsRepository;

    public List<SavingsGoal> getAllGoals() {
        return goalsRepository.findAll();
    }

    public Optional<SavingsGoal> getGoalById(Long id) {
        return goalsRepository.findById(id);
    }

    public List<SavingsGoal> getActiveGoals() {
        return goalsRepository.findByStatus("active");
    }

    public SavingsGoal saveGoal(SavingsGoal goal) {
        return goalsRepository.save(goal);
    }

    public void deleteGoal(Long id) {
        goalsRepository.deleteById(id);
    }
}
