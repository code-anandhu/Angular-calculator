import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  username: string = "";
  email: string = "";
  password: string = "";

  constructor(private router: Router) {}

  register() {
    if (!this.username || !this.email || !this.password) {
      alert("⚠️ Please fill the form completely");
      return;
    }

    // Get stored users or create empty array
    let users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if user already exists
    const exists = users.find((u: any) => u.email === this.email);
    if (exists) {
      alert("❌ A user with this email already exists");
      return;
    }

    // Add new user
    users.push({
      username: this.username,
      email: this.email,
      password: this.password
    });

    // Save to localStorage
    localStorage.setItem('users', JSON.stringify(users));

    alert(" Registration successful");
    
    // Redirect to login page
    this.router.navigate(['/login']);
  }
}
