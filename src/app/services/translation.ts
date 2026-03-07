import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export type Language = 'es' | 'en' | 'ru';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLangSubject = new BehaviorSubject<Language>('es');
  public currentLang$ = this.currentLangSubject.asObservable();

  private translationsSubject = new BehaviorSubject<any>({});
  public translations$ = this.translationsSubject.asObservable();

  constructor(private http: HttpClient) {
    // Cargar idioma guardado del localStorage
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && ['es', 'en', 'ru'].includes(savedLang)) {
      this.setLanguage(savedLang);
    } else {
      this.setLanguage('es');
    }
  }

  /**
   * Cambia el idioma actual y carga las traducciones
   */
  setLanguage(lang: Language): void {
    this.currentLangSubject.next(lang);
    localStorage.setItem('language', lang);
    this.loadTranslations(lang);
  }

  /**
   * Obtiene el idioma actual
   */
  getCurrentLanguage(): Language {
    return this.currentLangSubject.value;
  }

  /**
   * Carga las traducciones desde el archivo JSON
   */
  private loadTranslations(lang: Language): void {
    this.http.get(`/assets/i18n/${lang}.json`).subscribe({
      next: (translations) => {
        this.translationsSubject.next(translations);
      },
      error: (error) => {
        console.error(`Error loading translations for ${lang}:`, error);
      }
    });
  }

  /**
   * Obtiene una traducción específica por su ruta
   * Ejemplo: translate('nav.inicio') -> 'Inicio'
   */
  translate(key: string): string {
    const translations = this.translationsSubject.value;
    const keys = key.split('.');
    let result = translations;

    for (const k of keys) {
      if (result && result[k]) {
        result = result[k];
      } else {
        return key; // Retorna la clave si no encuentra traducción
      }
    }

    return result;
  }

  /**
   * Obtiene todas las traducciones actuales
   */
  getTranslations(): any {
    return this.translationsSubject.value;
  }
}
