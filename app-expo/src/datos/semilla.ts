import type { Actividad, Anuncio, FichaPublica, Premio, Reto, Usuario } from '@/tipos';

export const CLAVE_DATOS = 'i2h-datos-v1';

export const retosIniciales: Reto[] = [
  {
    id: 'videojuegos',
    numero: '01',
    titulo: 'Videojuegos',
    resumen: 'Construye un prototipo jugable en 32 horas. El sábado lo pruebas con mentores y el domingo lo muestras.',
    queHacer: 'Define una mecánica y hazla jugable. No hace falta arte final. El domingo cuentas cómo se juega en tres minutos.',
    categorias: ['Unity', 'Narrativa', 'Game feel'],
    edificioId: 'newton',
    sala: 'Sala 2',
    material:
      'Tutorías en Newton, sala 2: viernes 15:00 y sábado 10:00. Entras porque ya confirmaron tu asistencia. Entrega el domingo antes de las 14:00. El jurado juega el prototipo, no mira el arte final.',
  },
  {
    id: 'apps',
    numero: '02',
    titulo: 'Apps',
    resumen: 'Diseña una app que resuelva un problema real. El jurado prueba el flujo, no la presentación.',
    queHacer: 'Elige una persona, un problema y un flujo de tres pantallas. El domingo lo enseñas en el teléfono.',
    categorias: ['Producto', 'Interfaz', 'Datos'],
    edificioId: 'einstein',
    sala: 'Sala 1',
    material:
      'Tutorías en Einstein, sala 1: viernes 15:00 y sábado 10:00. Entras porque ya confirmaron tu asistencia. Entrega el domingo antes de las 14:00. El jurado prueba el flujo en el teléfono.',
  },
];

export const usuariosIniciales: Usuario[] = [
  {
    id: 'u-sofia',
    nombre: 'Sofía Andrade',
    correo: 'sofia@usfq.edu.ec',
    telefono: '0991112233',
    clave: 'hack2027',
    rol: 'estudiante',
    retoId: 'videojuegos',
    codigo: 'VG-1042',
    activo: true,
  },
  {
    id: 'u-mateo',
    nombre: 'Mateo Villacís',
    correo: 'mateo@usfq.edu.ec',
    telefono: '0984445566',
    clave: 'hack2027',
    rol: 'estudiante',
    retoId: 'apps',
    codigo: 'AP-2088',
    activo: true,
  },
  {
    id: 'u-admin',
    nombre: 'Ana Ruiz',
    correo: 'admin@interact2hack.com',
    telefono: '022977000',
    clave: 'hack2027',
    rol: 'admin',
    activo: true,
  },
];

export const actividadesIniciales: Actividad[] = [
  { id: 'a1', dia: 'vie', hora: '08:00', fin: '09:00', titulo: 'Desayuno y check-in', lugar: 'Hall principal', edificioId: 'hall', retoId: 'todos' },
  { id: 'a2', dia: 'vie', hora: '09:00', fin: '10:30', titulo: 'Apertura y presentación de retos', lugar: 'Teatro Calderón de la Barca', edificioId: 'teatro', retoId: 'todos' },
  { id: 'a3', dia: 'vie', hora: '10:30', fin: '12:30', titulo: 'Arranque de videojuegos', lugar: 'Newton · sala 2', edificioId: 'newton', retoId: 'videojuegos' },
  { id: 'a4', dia: 'vie', hora: '10:30', fin: '12:30', titulo: 'Arranque de apps', lugar: 'Einstein · sala 1', edificioId: 'einstein', retoId: 'apps' },
  { id: 'a5', dia: 'vie', hora: '12:30', fin: '13:30', titulo: 'Almuerzo', lugar: 'Cafetería', edificioId: 'cafeteria', retoId: 'todos' },
  { id: 'a6', dia: 'vie', hora: '15:00', fin: '16:30', titulo: 'Mentoría de videojuegos', lugar: 'Newton · sala 2', edificioId: 'newton', retoId: 'videojuegos', reservado: true },
  { id: 'a7', dia: 'vie', hora: '15:00', fin: '16:30', titulo: 'Mentoría de apps', lugar: 'Einstein · sala 1', edificioId: 'einstein', retoId: 'apps', reservado: true },
  { id: 'a8', dia: 'vie', hora: '19:00', fin: '20:00', titulo: 'Cena', lugar: 'Cafetería', edificioId: 'cafeteria', retoId: 'todos' },
  { id: 'a9', dia: 'vie', hora: '22:00', fin: '23:30', titulo: 'Noche de código', lugar: 'Coliseo', edificioId: 'coliseo', retoId: 'todos' },
  { id: 'a10', dia: 'sab', hora: '08:00', fin: '09:00', titulo: 'Desayuno', lugar: 'Cafetería', edificioId: 'cafeteria', retoId: 'todos' },
  { id: 'a11', dia: 'sab', hora: '10:00', fin: '11:30', titulo: 'Mentoría 2 de videojuegos', lugar: 'Newton · sala 2', edificioId: 'newton', retoId: 'videojuegos', reservado: true },
  { id: 'a12', dia: 'sab', hora: '10:00', fin: '11:30', titulo: 'Mentoría 2 de apps', lugar: 'Einstein · sala 1', edificioId: 'einstein', retoId: 'apps', reservado: true },
  { id: 'a13', dia: 'sab', hora: '13:00', fin: '14:00', titulo: 'Almuerzo', lugar: 'Cafetería', edificioId: 'cafeteria', retoId: 'todos' },
  { id: 'a14', dia: 'sab', hora: '16:00', fin: '17:30', titulo: 'Master talk', lugar: 'Teatro Calderón de la Barca', edificioId: 'teatro', retoId: 'todos' },
  { id: 'a15', dia: 'sab', hora: '19:00', fin: '20:00', titulo: 'Cena', lugar: 'Cafetería', edificioId: 'cafeteria', retoId: 'todos' },
  { id: 'a16', dia: 'dom', hora: '08:00', fin: '09:00', titulo: 'Desayuno', lugar: 'Cafetería', edificioId: 'cafeteria', retoId: 'todos' },
  { id: 'a17', dia: 'dom', hora: '11:00', fin: '12:00', titulo: 'Cierre de trabajo', lugar: 'Hall principal', edificioId: 'hall', retoId: 'todos' },
  { id: 'a18', dia: 'dom', hora: '15:00', fin: '16:30', titulo: 'Exposición', lugar: 'Miguel de Santiago', edificioId: 'miguel', retoId: 'todos' },
  { id: 'a19', dia: 'dom', hora: '17:00', fin: '18:30', titulo: 'Premiación', lugar: 'Teatro Calderón de la Barca', edificioId: 'teatro', retoId: 'todos' },
];

export const premiosIniciales: Premio[] = [
  { id: 'p1', titulo: 'Mejor juego jugable', detalle: 'Se entrega el domingo en el teatro.', retoId: 'videojuegos', lugar: 'Teatro Calderón de la Barca' },
  { id: 'p2', titulo: 'Mejor sensación de juego', detalle: 'Premia cómo se siente jugarlo, no el arte final.', retoId: 'videojuegos', lugar: 'Teatro Calderón de la Barca' },
  { id: 'p3', titulo: 'Mejor producto', detalle: 'El jurado prueba el flujo en el teléfono.', retoId: 'apps', lugar: 'Teatro Calderón de la Barca' },
  { id: 'p4', titulo: 'Premio del público', detalle: 'Lo vota quien recorra la exposición.', retoId: 'todos', lugar: 'Miguel de Santiago' },
];

export const anunciosIniciales: Anuncio[] = [
  {
    id: 'n1',
    titulo: 'Check-in a las 08:00',
    mensaje: 'Llega al hall principal con tu pase en el teléfono.',
    cuando: 'Vie 19 · 07:30',
    urgente: false,
  },
];

export function semilla() {
  return {
    sesionId: null as string | null,
    usuarios: usuariosIniciales,
    retos: retosIniciales,
    actividades: actividadesIniciales,
    premios: premiosIniciales,
    anuncios: anunciosIniciales,
    mentores: [] as FichaPublica[],
    auspiciantes: [] as FichaPublica[],
    asistencias: [] as { id: string; estudianteId: string; cuando: string }[],
  };
}

export type EstadoGuardado = ReturnType<typeof semilla>;
