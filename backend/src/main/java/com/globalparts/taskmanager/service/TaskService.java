package com.globalparts.taskmanager.service;

import com.globalparts.taskmanager.domain.Task;
import com.globalparts.taskmanager.domain.TaskStatus;
import com.globalparts.taskmanager.dto.TaskRequestDTO;
import com.globalparts.taskmanager.dto.TaskResponseDTO;
import com.globalparts.taskmanager.dto.TaskUpdateDTO;
import com.globalparts.taskmanager.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {
    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public TaskResponseDTO create(TaskRequestDTO taskRequestDTO) {
        Task task = new Task();
        task.setTitle(taskRequestDTO.getTitle());
        task.setDescription(taskRequestDTO.getDescription());
        task.setPriority(taskRequestDTO.getPriority());
        task.setDueDate(taskRequestDTO.getDueDate());

        return toDTO(taskRepository.save(task));
    }

    public List<TaskResponseDTO> list(TaskStatus status) {
        List<Task> tasks = (status != null) ? taskRepository.findByStatus(status) : taskRepository.findAll();
        return tasks.stream().map(this::toDTO).toList();
    }

    public TaskResponseDTO update(Long id, TaskUpdateDTO taskUpdateDTO) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        if (taskUpdateDTO.getTitle() != null) task.setTitle(taskUpdateDTO.getTitle());
        if (taskUpdateDTO.getDescription() != null) task.setDescription(taskUpdateDTO.getDescription());
        if (taskUpdateDTO.getStatus() != null) task.setStatus(taskUpdateDTO.getStatus());

        return toDTO(taskRepository.save(task));
    }

    public void delete(Long id) {
        if (!taskRepository.existsById(id)) {
            throw new RuntimeException("Task not found");
        }
        taskRepository.deleteById(id);
    }

    public TaskResponseDTO toDTO(Task task) {
        TaskResponseDTO dto = new TaskResponseDTO();
        dto.setId(task.getId());
        dto.setTitle(task.getTitle());
        dto.setDescription(task.getDescription());
        dto.setStatus(task.getStatus());
        dto.setPriority(task.getPriority());
        dto.setDueDate(task.getDueDate());
        dto.setCreatedAt(task.getCreatedAt());
        return dto;
    }
}
