package com.skj.model;

import lombok.Data;

@Data
public class CalculationResponse {
	
	private Double requiredPercentage;
	private String message;
	private Boolean isPossible;
}
