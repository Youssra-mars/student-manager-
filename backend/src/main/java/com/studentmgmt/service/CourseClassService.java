package com.studentmgmt.service;

import com.studentmgmt.model.CourseClass;
import com.studentmgmt.repository.CourseClassRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CourseClassService {
    @Autowired
    private CourseClassRepository courseClassRepository;

    public List<CourseClass> getAllClasses() {
        return courseClassRepository.findAll();
    }

    public Optional<CourseClass> getClassById(Long id) {
        return courseClassRepository.findById(id);
    }

    public CourseClass createClass(CourseClass courseClass) {
        return courseClassRepository.save(courseClass);
    }

    public CourseClass updateClass(Long id, CourseClass classDetails) {
        Optional<CourseClass> courseClass = courseClassRepository.findById(id);
        if (courseClass.isPresent()) {
            CourseClass c = courseClass.get();
            if (classDetails.getClassName() != null) c.setClassName(classDetails.getClassName());
            if (classDetails.getTeacher() != null) c.setTeacher(classDetails.getTeacher());
            if (classDetails.getSchedule() != null) c.setSchedule(classDetails.getSchedule());
            if (classDetails.getRoom() != null) c.setRoom(classDetails.getRoom());
            if (classDetails.getDescription() != null) c.setDescription(classDetails.getDescription());
            return courseClassRepository.save(c);
        }
        return null;
    }

    public void deleteClass(Long id) {
        courseClassRepository.deleteById(id);
    }

    public List<CourseClass> getClassesByTeacher(String teacher) {
        return courseClassRepository.findByTeacher(teacher);
    }
}
