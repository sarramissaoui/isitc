package com.project.isitc.models;


import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.ManyToOne;
import javax.persistence.Table;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(	name = "employees")
public class Employee {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	
	 private int id ;
	 private String name;
	 private String email;
	 private String jobTitle;
	 private String phone;
	 private String imageUrl;
	 private String description;
	 private String status="waiting";

	@ManyToOne()
	private User user;
	

}
