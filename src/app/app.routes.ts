import { Routes } from '@angular/router';
import { WelcomeScreen } from './screens/welcome-screen/welcome-screen';
import { Hometype } from './screens/hometype/hometype';
import { Estimate } from './estimate/estimate';
import { YearSlider } from './year-slider/year-slider';


export const routes: Routes = [
  // Show WelcomeComponent by default (empty path)
  { path: '', component: WelcomeScreen },
  
  // The path you use in this.router.navigate(['/next-screen'])
  { path: 'home-type', component:  Hometype},
  { path: 'estimate', component: Estimate },
  { path: 'year-slider', component: YearSlider}
];