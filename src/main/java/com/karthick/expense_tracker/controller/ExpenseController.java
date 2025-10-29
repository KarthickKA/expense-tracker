package com.karthick.expense_tracker.controller;

import com.karthick.expense_tracker.model.Expense;
import com.karthick.expense_tracker.service.ExpenseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin(origins ="*")
public class ExpenseController {
    @Autowired
    private ExpenseService expenseService;

    @GetMapping
    public List<Expense> getAllExpenses(){
        return expenseService.getAllExpenses();
    }

    @GetMapping("/{id}")
    public Optional<Expense> getExpenseById(@PathVariable String id){
        return expenseService.getExpenseById(id);
    }

    @PostMapping
    public Expense createExpense(@RequestBody Expense expense){
        return expenseService.saveExpense(expense);
    }

    @PutMapping("/{id}")
    public Expense updateExpense(@PathVariable String id,@RequestBody Expense expense){
        expense.setId(id);
        return expenseService.saveExpense(expense);
    }

    @DeleteMapping("/{id}")
    public String deleteExpense(@PathVariable String id){
        expenseService.deleteExpense(id);
        return "Expense Deleted Successfully";
    }

}
