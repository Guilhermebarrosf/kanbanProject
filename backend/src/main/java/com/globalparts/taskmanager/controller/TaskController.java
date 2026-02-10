package com.globalparts.taskmanager.controller;

import com.globalparts.taskmanager.domain.TaskStatus;
import com.globalparts.taskmanager.dto.TaskRequestDTO;
import com.globalparts.taskmanager.dto.TaskResponseDTO;
import com.globalparts.taskmanager.dto.TaskUpdateDTO;
import com.globalparts.taskmanager.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/tasks")
public class TaskController {

    private final TaskService taskService;
    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TaskResponseDTO createTask(@Valid @RequestBody TaskRequestDTO taskRequestDTO) {
        return taskService.create(taskRequestDTO);
    }

    @GetMapping
    public List<TaskResponseDTO> list(@RequestParam(required = false) TaskStatus status) {
        return taskService.list(status);
    }

    @PutMapping("/{id}")
    public TaskResponseDTO update(@PathVariable String id,@Valid @RequestBody TaskUpdateDTO taskUpdateDTO) {
        return taskService.update(Long.parseLong(id), taskUpdateDTO);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String id) {
        taskService.delete(Long.parseLong(id));
    }
}
