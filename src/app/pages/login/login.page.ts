import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonText, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonText, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class LoginPage implements OnInit {
  public credentials = {
    email: '',
    password: '',
  };

  public errorMessage = '';

  private readonly validUser = {
    email: 'jesus@gmail.com',
    password: 'jesus123',
    name: 'jesus',
  };

  constructor(private router: Router) {}

  ngOnInit() {}

  login() {
    this.errorMessage = '';
    const email = this.credentials.email?.trim().toLowerCase();

    if (email === this.validUser.email && this.credentials.password === this.validUser.password) {
      this.router.navigate(['/productos']);
      return;
    }

    this.errorMessage = 'Usuario o contraseña incorrectos.';
  }
}
