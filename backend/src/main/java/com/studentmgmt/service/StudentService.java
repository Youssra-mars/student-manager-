package com.studentmgmt.service;

import com.studentmgmt.model.Student;
import com.studentmgmt.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class StudentService {
    @Autowired
    private StudentRepository studentRepository;

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    public Student updateStudent(Long id, Student studentDetails) {
        Optional<Student> student = studentRepository.findById(id);
        if (student.isPresent()) {
            Student s = student.get();
            if (studentDetails.getName() != null) s.setName(studentDetails.getName());
            if (studentDetails.getAge() != null) s.setAge(studentDetails.getAge());
            if (studentDetails.getEmail() != null) s.setEmail(studentDetails.getEmail());
            if (studentDetails.getPhone() != null) s.setPhone(studentDetails.getPhone());
            if (studentDetails.getLevel() != null) s.setLevel(studentDetails.getLevel());
            if (studentDetails.getPhotoUrl() != null) s.setPhotoUrl(studentDetails.getPhotoUrl());
            return studentRepository.save(s);
        }
        return null;
    }

    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
    }

    public List<Student> getStudentsByLevel(String level) {
        return studentRepository.findByLevel(level);
    }
}
