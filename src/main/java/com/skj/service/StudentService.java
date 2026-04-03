package com.skj.service;

import java.util.List;

import com.skj.entity.Student;
import com.skj.model.CalculationResponse;


public interface StudentService {

	public CalculationResponse calculateTarget(Student student);

	public List<Student> getAllRecords();
	

}
