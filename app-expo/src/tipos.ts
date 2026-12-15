export type Dia = 'vie' | 'sab' | 'dom';
export type Rol = 'estudiante' | 'admin';
export type EstadoActividad = 'pasada' | 'ahora' | 'proxima';

export type Usuario = {
  id: string;
  nombre: string;
  correo: string;
  telefono: string;
  clave: string;
  rol: Rol;
  retoId?: string;
  codigo?: string;
  activo: boolean;
};

export type Reto = {
  id: string;
  numero: string;
  titulo: string;
  resumen: string;
  queHacer: string;
  categorias: string[];
  edificioId: string;
  sala: string;
  material: string;
};

export type Actividad = {
  id: string;
  dia: Dia;
  hora: string;
  fin: string;
  titulo: string;
  lugar: string;
  edificioId: string;
  retoId: string;
  reservado?: boolean;
};

export type Premio = {
  id: string;
  titulo: string;
  detalle: string;
  retoId: string;
  lugar: string;
};

export type Anuncio = {
  id: string;
  titulo: string;
  mensaje: string;
  cuando: string;
  urgente: boolean;
};

export type Asistencia = {
  id: string;
  estudianteId: string;
  cuando: string;
};

export type Punto = { x: number; y: number };

export type Edificio = {
  id: string;
  numero: string;
  nombre: string;
  uso: string;
  pasos: string[];
  busqueda: string;
  x: number;
  y: number;
  w: number;
  h: number;
  camino: Punto[];
};

export type RegistroNuevo = {
  nombre: string;
  correo: string;
  telefono: string;
  clave: string;
  retoId: string;
};
export type ColeccionFichas = 'mentores' | 'auspiciantes';

export type FichaPublica = {
  id: string;
  nombre: string;
  detalle: string;
  retoId?: string | null;
  imagen?: string | null;
};
