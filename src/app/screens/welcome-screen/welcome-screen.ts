import { Component } from '@angular/core';
import { CtaButton } from '../../shared/cta-button/cta-button';
import { Fox } from '../../shared/fox/fox';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome-screen',
  imports: [CtaButton, Fox],
  templateUrl: './welcome-screen.html',
  styleUrl: './welcome-screen.css',
})
export class WelcomeScreen {
  constructor(private router: Router) {}

  handleNextStep() {
    // Replace '/target-route' with the actual path defined in your app.routes.ts
    console.log("nextstep");
    this.router.navigate(['/home-type']); 
  }
}
