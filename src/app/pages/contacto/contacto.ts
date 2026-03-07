import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslationService } from '../../services/translation';
import { ParticleBackgroundComponent } from '../../components/particle-background/particle-background';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule, ParticleBackgroundComponent],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class ContactoComponent implements OnInit {
  translations: any = {};

  // Modelo del formulario
  formData = {
    nombre: '',
    email: '',
    telefono: '',
    servicio: '',
    mensaje: ''
  };

  constructor(public translationService: TranslationService) {}

  ngOnInit(): void {
    this.translationService.translations$.subscribe(translations => {
      this.translations = translations;
    });

    // Scroll to top cuando se carga la página
    window.scrollTo(0, 0);
  }

  onSubmit(event: Event): void {
    // El formulario usará Formspree, así que no necesitamos manejar el envío aquí
    // Formspree manejará el POST directamente
  }
}
