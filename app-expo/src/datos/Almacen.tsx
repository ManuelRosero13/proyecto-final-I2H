import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CLAVE_DATOS, semilla, type EstadoGuardado } from '@/datos/semilla';
import type { Actividad, Anuncio, Asistencia, ColeccionFichas, FichaPublica, Premio, RegistroNuevo, Reto, Usuario } from '@/tipos';

function nuevoId() {
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function prefijoDe(retoId: string) {
  if (retoId === 'videojuegos') return 'VG';
  if (retoId === 'apps') return 'AP';
  const letras = retoId.replace(/[^a-z]/gi, '').slice(0, 2).toUpperCase();
  return letras || 'RT';
}

function codigoNuevo(retoId: string, usuarios: Usuario[]) {
  const usados = new Set(usuarios.map((usuario) => usuario.codigo));
  let codigo = '';
  do {
    codigo = `${prefijoDe(retoId)}-${1000 + Math.floor(Math.random() * 9000)}`;
  } while (usados.has(codigo));
  return codigo;
}

export function tieneAcceso(asistencias: Asistencia[], usuarioId?: string) {
  if (!usuarioId) return false;
  return asistencias.some((asistencia) => asistencia.estudianteId === usuarioId);
}

export function normalizarCodigo(entrada: string) {
  const trozo = entrada.trim().split('/').pop() ?? '';
  const codigo = trozo.includes(':') ? (trozo.split(':').pop() ?? trozo) : trozo;
  return codigo.trim().toUpperCase();
}

type Guardado = void | Promise<boolean>;

export type Datos = {
  listo: boolean;
  conectado?: boolean;
  cargandoContenido?: boolean;
  errorContenido?: string;
  reintentar?: () => void;
  sesion: Usuario | null;
  usuarios: Usuario[];
  retos: Reto[];
  actividades: Actividad[];
  premios: Premio[];
  anuncios: Anuncio[];
  mentores: FichaPublica[];
  auspiciantes: FichaPublica[];
  guardarFicha: (coleccion: ColeccionFichas, ficha: Omit<FichaPublica, 'id'>, id?: string) => Guardado;
  asistencias: Asistencia[];
  entrar: (correo: string, clave: string) => string | null | Promise<string | null>;
  entrarConGoogle?: () => Promise<string | null>;
  perfilGoogle?: { correo: string; nombre: string };
  completarPerfilGoogle?: (datos: Omit<RegistroNuevo, 'correo' | 'clave'>) => Promise<string | null>;
  registrar: (datos: RegistroNuevo) => string | null | Promise<string | null>;
  salir: () => void | Promise<void>;
  desactivar: () => void;
  publicarActividad: (actividad: Omit<Actividad, 'id'>) => Guardado;
  actualizarActividad: (actividad: Actividad) => Guardado;
  quitarActividad: (id: string) => void;
  publicarPremio: (premio: Omit<Premio, 'id'>) => Guardado;
  quitarPremio: (id: string) => void;
  publicarAnuncio: (anuncio: Omit<Anuncio, 'id'>) => Guardado;
  quitarAnuncio: (id: string) => void;
  guardarReto: (reto: Reto) => Guardado;
  crearReto: (reto: Omit<Reto, 'id' | 'numero'>) => Guardado;
  asignarReto: (usuarioId: string, retoId: string) => void;
  buscarPase: (codigo: string) => Usuario | null;
  confirmarAsistencia: (codigo: string) => ResultadoAsistencia | Promise<ResultadoAsistencia>;
  restablecer: () => void;
};

type ResultadoAsistencia = 'ok' | 'ya' | 'no' | 'error';

export const Contexto = createContext<Datos | null>(null);

export function DatosProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<EstadoGuardado | null>(null);
  const estadoRef = useRef(estado);
  estadoRef.current = estado;

  useEffect(() => {
    let vivo = true;
    AsyncStorage.getItem(CLAVE_DATOS)
      .then((raw) => {
        if (!vivo) return;
        if (!raw) {
          setEstado(semilla());
          return;
        }
        const dato = JSON.parse(raw) as EstadoGuardado & { asistencias?: Asistencia[]; material?: string };
        if (!dato.usuarios || !dato.retos || !dato.actividades) {
          setEstado(semilla());
          return;
        }
        setEstado(completarGuardado(dato));
      })
      .catch(() => {
        if (vivo) setEstado(semilla());
      });
    return () => {
      vivo = false;
    };
  }, []);

  useEffect(() => {
    if (!estado) return;
    AsyncStorage.setItem(CLAVE_DATOS, JSON.stringify(estado)).catch(() => undefined);
  }, [estado]);

  const sesion = estado?.usuarios.find((usuario) => usuario.id === estado.sesionId && usuario.activo) ?? null;

  const valor: Datos = {
    listo: estado !== null,
    sesion,
    usuarios: estado?.usuarios ?? [],
    retos: estado?.retos ?? [],
    actividades: estado?.actividades ?? [],
    premios: estado?.premios ?? [],
    anuncios: estado?.anuncios ?? [],
    mentores: estado?.mentores ?? [],
    auspiciantes: estado?.auspiciantes ?? [],
    guardarFicha(coleccion, ficha, id) {
      const nueva = { ...ficha, id: id ?? nuevoId() };
      setEstado((prev) => {
        if (!prev) return prev;
        const fichas = prev[coleccion] ?? [];
        return { ...prev, [coleccion]: id ? fichas.map((item) => item.id === id ? nueva : item) : [...fichas, nueva] };
      });
    },
    asistencias: estado?.asistencias ?? [],
    entrar(correo, clave) {
      const actual = estadoRef.current;
      if (!actual) return 'Espera un momento y reintenta.';
      const usuario = actual.usuarios.find((item) => item.correo.toLowerCase() === correo.trim().toLowerCase());
      if (!usuario || usuario.clave !== clave) return 'Ese correo o esa contraseña no coinciden.';
      if (!usuario.activo) return 'Esta cuenta está desactivada. Regístrate otra vez con el mismo correo para reactivarla.';
      setEstado((prev) => (prev ? { ...prev, sesionId: usuario.id } : prev));
      return null;
    },
    registrar(datos) {
      const actual = estadoRef.current;
      if (!actual) return 'Espera un momento y reintenta.';
      const nombre = datos.nombre.trim();
      const correo = datos.correo.trim().toLowerCase();
      if (nombre.length < 3) return 'Escribe tu nombre.';
      if (!correo.includes('@') || !correo.includes('.')) return 'Escribe un correo válido.';
      if (datos.telefono.replace(/\D/g, '').length < 7) return 'Escribe tu teléfono.';
      if (datos.clave.length < 6) return 'La contraseña necesita al menos 6 caracteres.';
      if (!actual.retos.some((reto) => reto.id === datos.retoId)) return 'Elige tu reto.';
      const existente = actual.usuarios.find((usuario) => usuario.correo.toLowerCase() === correo);
      if (existente?.rol === 'admin' || existente?.activo) return 'Esa cuenta ya existe. Entra con tu correo.';
      setEstado((prev) => {
        if (!prev) return prev;
        if (existente && !existente.activo) {
          return {
            ...prev,
            sesionId: existente.id,
            usuarios: prev.usuarios.map((usuario) =>
              usuario.id === existente.id
                ? { ...usuario, nombre, correo, telefono: datos.telefono.trim(), clave: datos.clave, retoId: datos.retoId, rol: 'estudiante', activo: true }
                : usuario,
            ),
          };
        }
        const id = nuevoId();
        const usuario: Usuario = {
          id,
          nombre,
          correo,
          telefono: datos.telefono.trim(),
          clave: datos.clave,
          rol: 'estudiante',
          retoId: datos.retoId,
          codigo: codigoNuevo(datos.retoId, prev.usuarios),
          activo: true,
        };
        return { ...prev, sesionId: id, usuarios: [...prev.usuarios, usuario] };
      });
      return null;
    },
    salir() {
      setEstado((prev) => (prev ? { ...prev, sesionId: null } : prev));
    },
    desactivar() {
      setEstado((prev) => {
        if (!prev?.sesionId) return prev;
        return {
          ...prev,
          sesionId: null,
          usuarios: prev.usuarios.map((usuario) => (usuario.id === prev.sesionId ? { ...usuario, activo: false } : usuario)),
        };
      });
    },
    publicarActividad(actividad) {
      setEstado((prev) => (prev ? { ...prev, actividades: [...prev.actividades, { ...actividad, id: nuevoId() }] } : prev));
    },
    actualizarActividad(actividad) {
      setEstado((prev) =>
        prev ? { ...prev, actividades: prev.actividades.map((item) => (item.id === actividad.id ? actividad : item)) } : prev,
      );
    },
    quitarActividad(id) {
      setEstado((prev) => (prev ? { ...prev, actividades: prev.actividades.filter((item) => item.id !== id) } : prev));
    },
    publicarPremio(premio) {
      setEstado((prev) => (prev ? { ...prev, premios: [...prev.premios, { ...premio, id: nuevoId() }] } : prev));
    },
    quitarPremio(id) {
      setEstado((prev) => (prev ? { ...prev, premios: prev.premios.filter((item) => item.id !== id) } : prev));
    },
    publicarAnuncio(anuncio) {
      setEstado((prev) => (prev ? { ...prev, anuncios: [{ ...anuncio, id: nuevoId() }, ...prev.anuncios] } : prev));
    },
    quitarAnuncio(id) {
      setEstado((prev) => (prev ? { ...prev, anuncios: prev.anuncios.filter((item) => item.id !== id) } : prev));
    },
    guardarReto(reto) {
      setEstado((prev) => (prev ? { ...prev, retos: prev.retos.map((item) => (item.id === reto.id ? reto : item)) } : prev));
    },
    crearReto(reto) {
      setEstado((prev) => {
        if (!prev) return prev;
        const base = reto.titulo
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
        let id = base || 'reto';
        let n = 2;
        while (prev.retos.some((item) => item.id === id)) {
          id = `${base || 'reto'}-${n}`;
          n += 1;
        }
        const nuevo: Reto = {
          ...reto,
          material: (reto.material ?? '').trim(),
          id,
          numero: String(prev.retos.length + 1).padStart(2, '0'),
        };
        return { ...prev, retos: [...prev.retos, nuevo] };
      });
    },
    asignarReto(usuarioId, retoId) {
      setEstado((prev) =>
        prev
          ? { ...prev, usuarios: prev.usuarios.map((usuario) => (usuario.id === usuarioId ? { ...usuario, retoId } : usuario)) }
          : prev,
      );
    },
    buscarPase(codigo) {
      const normalizado = normalizarCodigo(codigo);
      if (!normalizado) return null;
      return estadoRef.current?.usuarios.find((usuario) => usuario.rol === 'estudiante' && usuario.activo && usuario.codigo === normalizado) ?? null;
    },
    confirmarAsistencia(codigo) {
      const normalizado = normalizarCodigo(codigo);
      const actual = estadoRef.current;
      const usuario = actual?.usuarios.find((item) => item.rol === 'estudiante' && item.activo && item.codigo === normalizado);
      if (!usuario || !actual) return 'no';
      if (actual.asistencias.some((asistencia) => asistencia.estudianteId === usuario.id)) return 'ya';
      setEstado((prev) =>
        prev
          ? { ...prev, asistencias: [{ id: nuevoId(), estudianteId: usuario.id, cuando: new Date().toISOString() }, ...prev.asistencias] }
          : prev,
      );
      return 'ok';
    },
    restablecer() {
      setEstado(semilla());
    },
  };

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

function completarGuardado(dato: EstadoGuardado & { asistencias?: Asistencia[] }): EstadoGuardado {
  const base = semilla();
  return {
    ...dato,
    retos: dato.retos.map((reto) => ({
      ...reto,
      material: reto.material ?? base.retos.find((item) => item.id === reto.id)?.material ?? '',
    })),
    actividades: dato.actividades.map((actividad) => ({
      ...actividad,
      reservado: actividad.reservado ?? base.actividades.find((item) => item.id === actividad.id)?.reservado ?? false,
    })),
    asistencias: dato.asistencias ?? [],
  };
}

export function useDatos() {
  const valor = useContext(Contexto);
  if (!valor) throw new Error('useDatos se usa dentro de DatosProvider');
  return valor;
}
