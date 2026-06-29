import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Footer } from './components/footer/footer';
import { Navbarcomponent } from './components/navbar/navbar';
import { Inicio } from './pages/inicio/inicio';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Footer,Navbarcomponent,Inicio],
  templateUrl: './app.html',
  styleUrl: './app.css'
 
})
export class App {
 
}
