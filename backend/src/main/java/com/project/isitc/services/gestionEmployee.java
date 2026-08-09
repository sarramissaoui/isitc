package com.project.isitc.services;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.project.isitc.models.Employee;
import com.project.isitc.repository.EmployeeRepository;

@Service
public class gestionEmployee implements IGestion {

	@Autowired
	EmployeeRepository er;

	@Override
	public Employee getEmployee(int id) {
		// TODO Auto-generated method stub
		return er.findById(id).get();
	}

}
