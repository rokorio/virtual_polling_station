
import { Component, inject, signal } from '@angular/core';
import { FormControl, Validators ,FormGroup} from '@angular/forms';
import { MatIconButton, MatAnchor } from '@angular/material/button';
import { MatFormField,MatError,MatSuffix,MatLabel } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { Router, RouterLink, RouterOutlet } from "@angular/router";
import {  } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [MatFormField, MatSuffix, MatLabel, MatIcon, MatIconButton, MatInput, MatAnchor, RouterOutlet],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
   
   Id = new FormControl('', [Validators.required,]);
   password = new FormControl('', [Validators.required, ]);

   constructor(private route: Router){}




   hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  submit(){
    this.route.navigate(['/mcas']);
  }


}
