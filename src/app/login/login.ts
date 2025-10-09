import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { AuthService } from '../services/auth';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
  ],
})
export class Login {
  form = new FormGroup({
    nome: new FormControl('', Validators.required),
    cognome: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', Validators.required),
    username: new FormControl('', Validators.required),
  });

  hide = true;

  toggleVisibility() {
    this.hide = !this.hide;
  }

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    if (this.form.valid) {
      const payload = {
        username: this.form.value.username,
        nome: this.form.value.nome,
        cognome: this.form.value.cognome,
        email: this.form.value.email,
        password: this.form.value.password,
      };

      this.auth.register(payload).subscribe({
        next: (res) => {
          console.log('Registrazione riuscita:', res);
          this.router.navigate(['/ingredienti']); // 🔥 redirect
        },
        error: (err) => {
          console.error('Errore registrazione:', err);
          console.error('Messaggio dal backend:', err.error);
        },
      });
    } else {
      console.warn('Form non valido');
    }
  }

  login() {
    const username = this.form.get('username')?.value;
    const password = this.form.get('password')?.value;

    if (!username || !password) {
      alert('Inserisci username e password');
      return;
    }

    this.auth.login({ username, password }).subscribe({
      next: () => {
        alert('Login effettuato con successo! 🍕');
      },
      error: () => {
        alert('Credenziali non valide');
      },
    });
  }
}
