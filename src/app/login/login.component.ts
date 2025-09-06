import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = "";
  password: string = "";

  constructor(private router: Router) {}

  onLogin() {
    if (!this.email || !this.password) {
      alert("⚠️ Please enter both email and password");
      return;
    }

    
    const users = JSON.parse(localStorage.getItem('users') || '[]');

  
    const validUser = users.find((u: any) => u.email === this.email && u.password === this.password);

    if (validUser) {
      alert(" Login successful");
      localStorage.setItem("loggedInUser", JSON.stringify(validUser)); // store session
      this.router.navigate(['/dashboard']); // redirect
    } else {
      alert("❌ No user found, please register first!");
    }
  }
}
