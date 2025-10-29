package com.karthick.expense_tracker.model;

import jakarta.persistence.*;

import java.time.LocalDate;
@Entity
@Table(name="expenses")
public class Expense {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private String id;

    private String title;
    private double amount;
    private String category;
    private LocalDate date;

    public Expense(){

    }
    public Expense(String title,double amount,String category,LocalDate date){
        this.title = title;
        this.amount = amount;
        this.category = category;
        this.date = date;
    }

    public String getId(){
        return id;
    }
    public void setId(String id){
        this.id = id;
    }
    public String getTitle(){
        return title;
    }
    public void setTitle(String title){
        this.title = title;
    }
    public double getAmount(){
        return amount;
    }
    public void setAmount(double amount){
        this.amount = amount;
    }
    public String getCategory(){
        return category;
    }
    public void setCategory(String category){
        this.category = category;
    }
    public LocalDate getDate(){
        return date;
    }
    public void setDate(LocalDate date){
        this.date = date;
    }
}
