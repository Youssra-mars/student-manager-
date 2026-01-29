package com.studentmgmt.controller;

import com.studentmgmt.model.CourseClass;
import com.studentmgmt.service.CourseClassService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/classes")
public class ClassController {
    @Autowired
    private CourseClassService courseClassService;

    @GetMapping
    public ResponseEntity<List<CourseClass>> getAllClasses() {
        return ResponseEntity.ok(courseClassService.getAllClasses());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CourseClass> getClassById(@PathVariable Long id) {
        Optional<CourseClass> courseClass = courseClassService.getClassById(id);
        return courseClass.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<CourseClass> createClass(@RequestBody CourseClass courseClass) {
        return ResponseEntity.status(HttpStatus.CREATED).body(courseClassService.createClass(courseClass));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CourseClass> updateClass(@PathVariable Long id, @RequestBody CourseClass classDetails) {
        CourseClass updatedClass = courseClassService.updateClass(id, classDetails);
        if (updatedClass != null) {
            return ResponseEntity.ok(updatedClass);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteClass(@PathVariable Long id) {
        courseClassService.deleteClass(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/teacher/{teacher}")
    public ResponseEntity<List<CourseClass>> getClassesByTeacher(@PathVariable String teacher) {
        return ResponseEntity.ok(courseClassService.getClassesByTeacher(teacher));
    }
}
