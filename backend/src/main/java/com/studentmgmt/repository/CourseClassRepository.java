package com.studentmgmt.repository;

import com.studentmgmt.model.CourseClass;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CourseClassRepository extends JpaRepository<CourseClass, Long> {
    List<CourseClass> findByTeacher(String teacher);
    List<CourseClass> findByClassName(String className);
}
