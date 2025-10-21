import { Component } from '@angular/core';
import { FormLogin } from '../form-login/form-login';

@Component({
  selector: 'app-header',
  imports: [
    FormLogin
  ],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

}
