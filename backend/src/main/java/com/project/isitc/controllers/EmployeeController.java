package com.project.isitc.controllers;

import java.util.List;

import javax.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.project.isitc.models.Employee;
import com.project.isitc.repository.EmployeeRepository;

import com.project.isitc.services.gestionEmployee;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/Employees")
public class EmployeeController {
	
	@Autowired
	EmployeeRepository er;
	@Autowired
	gestionEmployee ge;
	
	@PostMapping("/add")
	public void addEmployee (@Valid @RequestBody Employee e) {
		er.save(e);
	} 
	@GetMapping("/all")
	public List<Employee> getAllEmployees () {
		return er.findAll();
	}
	@GetMapping("/me/{nameU}")
	public List<Employee> getMyEmployees (@PathVariable("nameU") String nameU) {
		return er.rechercherEmployeesParUsernameUser(nameU);
	}
	@DeleteMapping("/delete/{id}")
	public void delete(@PathVariable("id") int id) {
		er.deleteById(id);
	}
	@GetMapping("/Employee/{id}")
	public Employee productById(@PathVariable("id") int id ){
		return er.findById(id).get();
	}
	
	@GetMapping("/getemployee/{mc}")
	public List<Employee> ProductByMC(@PathVariable("mc") String mot ){
		return er.findBynameContains(mot);
	} 
//	@PostMapping("/update/{id}")
//	public void updateAnnonce (@PathVariable("id") int id) {
//		ar.save(a);
//	} 
	
	
	
	
}
