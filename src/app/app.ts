import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { FormLogin } from './components/form-login/form-login';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Header,
    FormLogin,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Login');
}
