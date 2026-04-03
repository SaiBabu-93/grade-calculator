package com.skj.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.skj.entity.Student;
import com.skj.model.CalculationResponse;
import com.skj.service.StudentService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;



@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {
	
	@Autowired private StudentService studentService;
	
	
	@PostMapping("/calculate")
	public ResponseEntity<CalculationResponse> calculate(@RequestBody Student student) {
		CalculationResponse calculateTarget = studentService.calculateTarget(student);
		
		return ResponseEntity.ok(calculateTarget);
	}
	
	@GetMapping("/all")
	public List<Student> getStudents() {
		return studentService.getAllRecords();
	}
	
	

}
