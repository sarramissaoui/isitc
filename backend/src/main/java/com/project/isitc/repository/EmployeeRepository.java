package com.project.isitc.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.rest.core.annotation.RestResource;
import org.springframework.stereotype.Repository;

import com.project.isitc.models.Employee;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee , Integer>{

	public List<Employee> findBynameContains(String mc);
	
	@RestResource(path="/rechEparU")
	@Query("select e from Employee e where e.user.username=:nameU")
	public List<Employee> rechercherEmployeesParUsernameUser(@Param("nameU") String nameU);
	
}
