package com.studentmgmt.service;

import com.studentmgmt.model.Enrollment;
import com.studentmgmt.model.Student;
import com.studentmgmt.model.CourseClass;
import com.studentmgmt.repository.EnrollmentRepository;
import com.studentmgmt.repository.StudentRepository;
import com.studentmgmt.repository.CourseClassRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class EnrollmentService {
    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private CourseClassRepository courseClassRepository;

    public List<Enrollment> getAllEnrollments() {
        return enrollmentRepository.findAll();
    }

    public Optional<Enrollment> getEnrollmentById(Long id) {
        return enrollmentRepository.findById(id);
    }

    public Enrollment enrollStudent(Long studentId, Long classId) {
        Student student = studentRepository.findById(studentId).orElse(null);
        CourseClass courseClass = courseClassRepository.findById(classId).orElse(null);

        if (student != null && courseClass != null) {
            Enrollment enrollment = new Enrollment();
            enrollment.setStudent(student);
            enrollment.setCourseClass(courseClass);
            enrollment.setStatus("ACTIVE");
            return enrollmentRepository.save(enrollment);
        }
        return null;
    }

    public void removeEnrollment(Long id) {
        enrollmentRepository.deleteById(id);
    }

    public List<Enrollment> getStudentEnrollments(Long studentId) {
        return enrollmentRepository.findByStudentId(studentId);
    }

    public List<Enrollment> getClassEnrollments(Long classId) {
        return enrollmentRepository.findByCourseClassId(classId);
    }
}
