package com.globalparts.taskmanager.dto;

import com.globalparts.taskmanager.domain.TaskStatus;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TaskUpdateDTO {

    private String title;
    private String description;
    private TaskStatus status;
}
