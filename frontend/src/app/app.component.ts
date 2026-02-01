import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule], 
  templateUrl: './app.component.html', 
  styleUrl: './app.component.css'    
})
export class AppComponent implements OnInit {
  productos: any[] = [];
  nuevo = { nombre: '', precio: null };
  url = 'http://127.0.0.1:3000/productos';

  constructor(private http: HttpClient) {}

  ngOnInit() { 
    this.obtener(); 
  }

  obtener() {
    this.http.get<any[]>(this.url).subscribe({
      next: (res) => this.productos = res,
      error: (err) => console.error('Error:', err)
    });
  }

  crear() {
    if (!this.nuevo.nombre || this.nuevo.precio === null) return;
    this.http.post(this.url, this.nuevo).subscribe({
      next: () => {
        this.obtener();
        this.nuevo = { nombre: '', precio: null };
      }
    });
  }

  eliminar(id: string) {
    this.http.delete(`${this.url}/${id}`).subscribe({
      next: () => this.obtener()
    });
  }
}