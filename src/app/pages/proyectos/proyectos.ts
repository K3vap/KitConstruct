import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslationService } from '../../services/translation';
import { ParticleBackgroundComponent } from '../../components/particle-background/particle-background';

@Component({
  selector: 'app-proyectos',
  standalone: true,
  imports: [CommonModule, RouterModule, ParticleBackgroundComponent],
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css'
})
export class ProyectosComponent implements OnInit {
  translations: any = {};

  constructor(public translationService: TranslationService) {}

  ngOnInit(): void {
    this.translationService.translations$.subscribe(translations => {
      this.translations = translations;
    });

    // Scroll to top cuando se carga la página
    window.scrollTo(0, 0);
  }
}
