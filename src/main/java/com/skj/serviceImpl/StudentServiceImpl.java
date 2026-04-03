package com.skj.serviceImpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.skj.entity.Student;
import com.skj.model.CalculationResponse;
import com.skj.repository.StudentRepository;
import com.skj.service.StudentService;

@Service
public class StudentServiceImpl implements StudentService{
	
	@Autowired StudentRepository studentRepository;

	@Override
	public CalculationResponse calculateTarget(Student student) {
		
		int totalSems=student.getTotalSemesters();
		int semsDone=student.getSmestersDone();
		int semsLeft=totalSems-semsDone;
		
		
		double currentPercentage=student.getCurrentPercentage();
		double targetPercentage=student.getTargetPercentage();
		
		double totalPointsNeeded=totalSems * targetPercentage;
		double currentPoints=semsDone *currentPercentage;
		double requiredPerSem= (totalPointsNeeded-currentPoints)/semsLeft;
		requiredPerSem = Math.round(requiredPerSem * 100.0) / 100.0;
		
		CalculationResponse response=new CalculationResponse();
		response.setRequiredPercentage(requiredPerSem);
		student.setRequiredNext(requiredPerSem);
		
		if(semsLeft<=0) {
			response.setIsPossible(false);
			student.setIsPossible(false);
			if(currentPercentage>=requiredPerSem) {
				response.setMessage("Goal Achieved! You finished with " + currentPercentage + "%.");
			}else {
				response.setMessage("Course Completed. Your final percentage is " + currentPercentage + "%.");
			}
		}else if(requiredPerSem > 100) {
			response.setIsPossible(false);
			student.setIsPossible(false);
			response.setMessage("Impossible! You need " + requiredPerSem + "% to reach your goal.");
		}else {
			response.setIsPossible(true);
			student.setIsPossible(true);
			response.setMessage("Target: " + requiredPerSem + "% in each of the remaining " + semsLeft + " semesters.");
		}
		studentRepository.save(student);
		return response;
		
	}

	@Override
	public List<Student> getAllRecords() {
		List<Student> all = studentRepository.findAll();
		return all;
	}
	
	
 
}
