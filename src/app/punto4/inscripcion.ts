import { Injectable } from '@angular/core';

export interface Inscripcion {
  id: number;
  dni: string;
  email: string;
  curso: string;
  categoriaAlumno: number;
  precioBase: number;
  precioFinal: number;
  fechaInscripcion: Date;
}

@Injectable({
  providedIn: 'root'
})
export class InscripcionService {

  private inscripciones: Inscripcion[] = [];
  private nextId = 1;

  agregar(inscripcion: Omit<Inscripcion, 'id'>): Inscripcion {
    const nueva: Inscripcion = { id: this.nextId++, ...inscripcion };
    this.inscripciones.push(nueva);
    return nueva;
  }

  obtenerTodas(): Inscripcion[] {
    return [...this.inscripciones];
  }

  obtenerPorId(id: number): Inscripcion | undefined {
    return this.inscripciones.find(i => i.id === id);
  }

  actualizar(id: number, datos: Partial<Inscripcion>): boolean {
    const idx = this.inscripciones.findIndex(i => i.id === id);
    if (idx === -1) return false;
    this.inscripciones[idx] = { ...this.inscripciones[idx], ...datos };
    return true;
  }

  eliminar(id: number): boolean {
    const idx = this.inscripciones.findIndex(i => i.id === id);
    if (idx === -1) return false;
    this.inscripciones.splice(idx, 1);
    return true;
  }

  obtenerResumen() {
    const categorias = [
      { id: 1, nombre: 'Estudiante', descuento: 0.35 },
      { id: 2, nombre: 'Egresado',   descuento: 0.50 },
      { id: 3, nombre: 'Particular', descuento: 0.00 },
    ];
    return categorias.map(cat => {
      const grupo = this.inscripciones.filter(i => i.categoriaAlumno === cat.id);
      const total = grupo.reduce((acc, i) => acc + i.precioFinal, 0);
      return { nombre: cat.nombre, cantidad: grupo.length, total, descuento: cat.descuento };
    });
  }

  obtenerTotalGeneral(): number {
    return this.inscripciones.reduce((acc, i) => acc + i.precioFinal, 0);
  }
}