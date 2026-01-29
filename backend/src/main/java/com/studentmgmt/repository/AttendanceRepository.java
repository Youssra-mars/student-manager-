package com.studentmgmt.repository;

import com.studentmgmt.model.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.time.LocalDate;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByStudentId(Long studentId);
    List<Attendance> findByCourseClassId(Long classId);
    List<Attendance> findByAttendanceDateBetween(LocalDate start, LocalDate end);
}
