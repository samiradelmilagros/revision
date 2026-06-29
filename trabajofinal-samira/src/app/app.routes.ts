import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Productoscomponent } from './pages/productos/productos';
import { Contacto } from './pages/contacto/contacto';
import { Nosotros } from './pages/nosotros/nosotros';
import { NotFound } from './pages/not-found/not-found';
export const routes: Routes = [
    {path: 'inicio',component:Inicio},
    {path: 'productos',component:Productoscomponent},
    {path: 'contacto',component:Contacto},
    {path: 'nosotros',component:Nosotros},
    {path: 'buscar/:nombre',component :NotFound},
    {path: '**',component:NotFound}, //pagina 404

];
