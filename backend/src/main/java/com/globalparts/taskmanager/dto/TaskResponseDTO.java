package com.globalparts.taskmanager.dto;

import com.globalparts.taskmanager.domain.TaskPriority;
import com.globalparts.taskmanager.domain.TaskStatus;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class TaskResponseDTO {
    private Long id;
    private String title;
    private String description;
    private TaskStatus status;
    private TaskPriority priority;
    private LocalDateTime dueDate;
    private LocalDateTime createdAt;

}
