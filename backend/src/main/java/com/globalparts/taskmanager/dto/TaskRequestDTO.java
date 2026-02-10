package com.globalparts.taskmanager.dto;

import com.globalparts.taskmanager.domain.TaskPriority;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class TaskRequestDTO {

    @NotBlank
    private String title;
    private String description;
    @NotNull
    private TaskPriority priority;
    @NotNull
    private LocalDateTime dueDate;
}
