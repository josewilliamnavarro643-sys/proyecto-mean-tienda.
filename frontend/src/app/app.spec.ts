import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component'; // Importación corregida
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AppComponent, 
        HttpClientModule, 
        FormsModule
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    // Ajustado al título que pusimos en el HTML: "Gestión de Inventario"
    expect(compiled.querySelector('h1')?.textContent).toContain('Gestión de Inventario');
  });
});