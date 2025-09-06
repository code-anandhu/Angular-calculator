import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule , CommonModule], 
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  
  // Inputs
  loanAmount: number = 0;
  interestRate: number = 0;
  tenure: number = 0; // in months

  // Outputs
  emi: number = 0;
  totalPayment: number = 0;
  totalInterest: number = 0;

  // Flag to show results
  calculated: boolean = false;

  // EMI Calculation Function
  calculateEMI() {
    if (this.loanAmount > 0 && this.interestRate > 0 && this.tenure > 0) {
      let principal = this.loanAmount;
      let rate = this.interestRate / (12 * 100); // monthly interest rate
      let time = this.tenure;

      // EMI Formula
      this.emi =
        (principal * rate * Math.pow(1 + rate, time)) /
        (Math.pow(1 + rate, time) - 1);

      this.totalPayment = this.emi * time;
      this.totalInterest = this.totalPayment - principal;
      this.calculated = true;
    } else {
      alert('Please enter valid loan details.');
    }
  }
}
