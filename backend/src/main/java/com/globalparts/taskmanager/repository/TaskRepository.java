package com.globalparts.taskmanager.repository;

import com.globalparts.taskmanager.domain.Task;
import com.globalparts.taskmanager.domain.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByStatus(TaskStatus status);
}
