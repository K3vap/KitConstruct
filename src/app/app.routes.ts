import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ProyectosComponent } from './pages/proyectos/proyectos';
import { SobreNosotrosComponent } from './pages/sobre-nosotros/sobre-nosotros';
import { ContactoComponent } from './pages/contacto/contacto';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'proyectos', component: ProyectosComponent },
  { path: 'sobre-nosotros', component: SobreNosotrosComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: '**', redirectTo: '' } // Redirige rutas no encontradas al home
];
