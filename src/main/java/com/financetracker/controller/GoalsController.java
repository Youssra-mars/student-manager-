package com.financetracker.controller;

import com.financetracker.model.SavingsGoal;
import com.financetracker.service.GoalsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/goals")
@CrossOrigin(origins = "*")
public class GoalsController {

    @Autowired
    private GoalsService goalsService;

    @GetMapping
    public ResponseEntity<List<SavingsGoal>> getAllGoals() {
        return ResponseEntity.ok(goalsService.getAllGoals());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SavingsGoal> getGoalById(@PathVariable Long id) {
        Optional<SavingsGoal> goal = goalsService.getGoalById(id);
        return goal.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<SavingsGoal> createGoal(@RequestBody SavingsGoal goal) {
        SavingsGoal saved = goalsService.saveGoal(goal);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<SavingsGoal> updateGoal(
            @PathVariable Long id,
            @RequestBody SavingsGoal goal) {
        Optional<SavingsGoal> existing = goalsService.getGoalById(id);
        if (existing.isPresent()) {
            goal.setId(id);
            SavingsGoal updated = goalsService.saveGoal(goal);
            return ResponseEntity.ok(updated);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGoal(@PathVariable Long id) {
        if (goalsService.getGoalById(id).isPresent()) {
            goalsService.deleteGoal(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
