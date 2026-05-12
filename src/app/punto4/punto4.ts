import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Inscripcion } from './inscripcion';

@Component({
  selector: 'app-punto4',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './punto4.html',
  styleUrl: './punto4.css',
})
export class Punto4 implements OnInit {

  formInscripcion = {
    dni: '',
    email: '',
    curso: '',
    categoriaAlumno: 0,
    precioBase: null as number | null,
  };

  precioFinal: number | null = null;
  mostrarPrecio = false;
  modoEdicion = false;
  idEditando: number | null = null;
  inscripciones: Inscripcion[] = [];
  resumen: any[] = [];
  totalGeneral = 0;
  mensaje = '';
  tipoMensaje: 'success' | 'danger' | '' = '';

  categorias = [
    { id: 1, nombre: 'Estudiante (35% dto.)' },
    { id: 2, nombre: 'Egresado (50% dto.)' },
    { id: 3, nombre: 'Particular (sin dto.)' },
  ];

  cursos = [
    'Angular Avanzado',
    'Node.js & Express',
    'Base de Datos SQL',
    'Python para Data Science',
    'Desarrollo Móvil con React Native',
  ];

  constructor(private svc: Inscripcion) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  calcularPrecio(): void {
    const precio = this.formInscripcion.precioBase;
    const cat = Number(this.formInscripcion.categoriaAlumno);
    if (precio && precio > 0 && cat > 0) {
      this.mostrarPrecio = true;
      const descuentos: { [key: number]: number } = { 1: 0.35, 2: 0.50, 3: 0 };
      this.precioFinal = precio * (1 - (descuentos[cat] ?? 0));
    } else {
      this.mostrarPrecio = false;
      this.precioFinal = null;
    }
  }

  registrar(): void {
    const { dni, email, curso, categoriaAlumno, precioBase } = this.formInscripcion;
    if (!dni || !email || !curso || !categoriaAlumno || !precioBase || precioBase <= 0) {
      this.mostrarMensaje('Completá todos los campos correctamente.', 'danger');
      return;
    }
    const datos = {
      dni, email, curso,
      categoriaAlumno: Number(categoriaAlumno),
      precioBase: precioBase!,
      precioFinal: this.precioFinal!,
      fechaInscripcion: new Date(),
    };
    if (this.modoEdicion && this.idEditando !== null) {
      this.svc.actualizar(this.idEditando, datos);
      this.mostrarMensaje('Inscripción actualizada.', 'success');
      this.modoEdicion = false;
      this.idEditando = null;
    } else {
      this.svc.agregar(datos);
      this.mostrarMensaje('Inscripción registrada.', 'success');
    }
    this.limpiarFormulario();
    this.cargarDatos();
  }

  editar(ins: Inscripcion): void {
    this.formInscripcion = {
      dni: ins.dni, email: ins.email, curso: ins.curso,
      categoriaAlumno: ins.categoriaAlumno, precioBase: ins.precioBase,
    };
    this.precioFinal = ins.precioFinal;
    this.mostrarPrecio = true;
    this.modoEdicion = true;
    this.idEditando = ins.id;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  eliminar(id: number): void {
    if (confirm('¿Eliminar esta inscripción?')) {
      this.svc.eliminar(id);
      this.cargarDatos();
      this.mostrarMensaje('Inscripción eliminada.', 'success');
    }
  }

  cancelarEdicion(): void {
    this.modoEdicion = false;
    this.idEditando = null;
    this.limpiarFormulario();
  }

  private cargarDatos(): void {
    this.inscripciones = this.svc.obtenerTodas();
    this.resumen = this.svc.obtenerResumen();
    this.totalGeneral = this.svc.obtenerTotalGeneral();
  }

  private limpiarFormulario(): void {
    this.formInscripcion = { dni: '', email: '', curso: '', categoriaAlumno: 0, precioBase: null };
    this.precioFinal = null;
    this.mostrarPrecio = false;
  }

  private mostrarMensaje(texto: string, tipo: 'success' | 'danger'): void {
    this.mensaje = texto;
    this.tipoMensaje = tipo;
    setTimeout(() => { this.mensaje = ''; this.tipoMensaje = ''; }, 3500);
  }

  nombreCategoria(id: number): string {
    const map: { [key: number]: string } = { 1: 'Estudiante', 2: 'Egresado', 3: 'Particular' };
    return map[id] ?? '-';
  }
}