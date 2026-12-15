import { useEffect, useState, type ReactNode } from 'react';
import { Platform } from 'react-native';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { collection, deleteDoc, doc, getDoc, onSnapshot, runTransaction, setDoc, updateDoc, writeBatch } from 'firebase/firestore';
import { Contexto, normalizarCodigo, type Datos } from '@/datos/Almacen';
import { firebase } from '@/datos/firebase';
import { actividadesIniciales, anunciosIniciales, premiosIniciales, retosIniciales } from '@/datos/semilla';
import type { FichaPublica, Reto, Usuario } from '@/tipos';

const semilla = {
  mentores: [] as FichaPublica[],
  auspiciantes: [] as FichaPublica[],
  actividades: actividadesIniciales,
  anuncios: anunciosIniciales,
  premios: premiosIniciales,
  retos: retosIniciales,
};

type Coleccion = keyof typeof semilla;
const colecciones = Object.keys(semilla) as Coleccion[];
const datosVacios: typeof semilla = { actividades: [], anuncios: [], premios: [], retos: [], mentores: [], auspiciantes: [] };
type Perfil = Omit<Usuario, 'clave'>;
type DetalleReto = Pick<Reto, 'queHacer' | 'material'>;
function separarReto({ material, queHacer, ...publico }: Reto) {
  return { publico, detalle: { material, queHacer } };
}
const usuarioVista = (perfil: Perfil): Usuario => ({ ...perfil, clave: '' });
const mensajeDatos = 'No pudimos cargar los datos del evento. Revisa tu conexión y reintenta.';

export function DatosFirebase({ children, conexion }: { children: ReactNode; conexion: NonNullable<typeof firebase> }) {
  const { auth, db } = conexion;
  const [contenido, setContenido] = useState(datosVacios);
  const [cargadas, setCargadas] = useState<string[]>([]);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [intento, setIntento] = useState(0);
  const [listo, setListo] = useState(false);
  const [sesion, setSesion] = useState<Usuario | null>(null);
  const [perfilGoogle, setPerfilGoogle] = useState<Datos['perfilGoogle']>();
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [asistencias, setAsistencias] = useState<Datos['asistencias']>([]);
  const [detalles, setDetalles] = useState<Record<string, DetalleReto>>({});
  const errorDe = (clave: string, mensaje: string) => setErrores((prev) => ({ ...prev, [clave]: mensaje }));

  useEffect(() => {
    const eliminar = colecciones.map((nombre) => onSnapshot(collection(db, nombre), (snapshot) => {
      setContenido((prev) => ({ ...prev, [nombre]: snapshot.docs.map((item) => ({ ...item.data(), id: item.id })) }));
      setCargadas((prev) => prev.includes(nombre) ? prev : [...prev, nombre]);
      errorDe(nombre, '');
    }, () => errorDe(nombre, mensajeDatos)));
    return () => eliminar.forEach((cerrar) => cerrar());
  }, [db, intento]);

  useEffect(() => {
    let cerrarPerfil: (() => void) | undefined;
    const cerrarAuth = onAuthStateChanged(auth, (cuenta) => {
      cerrarPerfil?.();
      setSesion(null);
      setPerfilGoogle(undefined);
      setListo(!cuenta);
      errorDe('sesion', '');
      if (!cuenta) return;
      cerrarPerfil = onSnapshot(doc(db, 'usuarios', cuenta.uid), (snapshot) => {
        const perfil = snapshot.data() as Perfil | undefined;
        setSesion(perfil?.activo ? usuarioVista(perfil) : null);
        const vieneDeGoogle = cuenta.providerData.some((proveedor) => proveedor.providerId === 'google.com');
        setPerfilGoogle(!perfil?.activo && vieneDeGoogle && cuenta.email
          ? { correo: cuenta.email, nombre: cuenta.displayName ?? '' }
          : undefined);
        setListo(true);
      }, () => {
        errorDe('sesion', mensajeDatos);
        setListo(true);
      });
    });
    return () => { cerrarAuth(); cerrarPerfil?.(); };
  }, [auth, db, intento]);

  const uid = sesion?.id;
  const rol = sesion?.rol;
  useEffect(() => {
    if (!uid) return;
    const fallo = () => errorDe('operacion', mensajeDatos);
    if (rol === 'admin') {
      const cerrarUsuarios = onSnapshot(collection(db, 'usuarios'), (snap) => {
        setUsuarios(snap.docs.map((item) => usuarioVista(item.data() as Perfil)));
      }, fallo);
      const cerrarAsistencias = onSnapshot(collection(db, 'asistencias'), (snap) => {
        setAsistencias(snap.docs.map((item) => item.data() as Datos['asistencias'][number]));
      }, fallo);
      return () => { cerrarUsuarios(); cerrarAsistencias(); setUsuarios([]); setAsistencias([]); };
    }
    const cerrar = onSnapshot(doc(db, 'asistencias', uid), (snap) => {
      setAsistencias(snap.exists() ? [snap.data() as Datos['asistencias'][number]] : []);
    }, fallo);
    return () => { cerrar(); setAsistencias([]); };
  }, [db, intento, rol, uid]);

  const retoId = sesion?.retoId;
  const confirmado = asistencias.some((item) => item.estudianteId === uid);
  useEffect(() => {
    if (!uid) return;
    const fallo = () => errorDe('detalle', mensajeDatos);
    const cerrar = rol === 'admin'
      ? onSnapshot(collection(db, 'materiales'), (snap) => {
        setDetalles(Object.fromEntries(snap.docs.map((item) => [item.id, item.data() as DetalleReto])));
        errorDe('detalle', '');
      }, fallo)
      : confirmado && retoId
        ? onSnapshot(doc(db, 'materiales', retoId), (snap) => {
          setDetalles(snap.exists() ? { [retoId]: snap.data() as DetalleReto } : {});
          errorDe('detalle', '');
        }, fallo)
        : undefined;
    return () => { cerrar?.(); setDetalles({}); errorDe('detalle', ''); };
  }, [confirmado, db, intento, retoId, rol, uid]);

  async function guardar(tarea: Promise<unknown>) {
    errorDe('operacion', '');
    try {
      await tarea;
      return true;
    } catch {
      errorDe('operacion', 'No pudimos guardar el cambio. Revisa tu conexión y vuelve a intentarlo.');
      return false;
    }
  }
  function publicar(nombre: Exclude<Coleccion, 'retos'>, dato: object) {
    const referencia = doc(collection(db, nombre));
    return guardar(setDoc(referencia, { ...dato, id: referencia.id }));
  }
  function guardarReto(reto: Reto) {
    const { publico, detalle } = separarReto(reto);
    const lote = writeBatch(db);
    lote.set(doc(db, 'retos', reto.id), publico);
    lote.set(doc(db, 'materiales', reto.id), detalle);
    return guardar(lote.commit());
  }
  const buscarPase: Datos['buscarPase'] = (codigo) => {
    const normalizado = normalizarCodigo(codigo);
    return usuarios.find((item) => item.codigo === normalizado && item.activo && item.rol === 'estudiante') ?? null;
  };

  const valor: Datos = {
    ...contenido,
    retos: contenido.retos.map((reto) => ({
      ...reto, queHacer: '', material: '',
      ...(rol === 'admin' || (confirmado && reto.id === retoId) ? detalles[reto.id] : undefined),
    })),
    conectado: true,
    listo,
    cargandoContenido: cargadas.length < colecciones.length,
    errorContenido: Object.values(errores).find(Boolean),
    reintentar() { setErrores({}); setIntento((prev) => prev + 1); },
    sesion,
    perfilGoogle,
    entrarConGoogle: Platform.OS === 'web' ? async () => {
      try {
        await signInWithPopup(auth, new GoogleAuthProvider());
        return null;
      } catch (error) {
        const codigo = error instanceof Error && 'code' in error ? error.code : undefined;
        if (codigo === 'auth/popup-closed-by-user' || codigo === 'auth/cancelled-popup-request') return null;
        if (codigo === 'auth/popup-blocked') return 'Permite las ventanas emergentes para entrar con Google.';
        if (codigo === 'auth/unauthorized-domain') return 'Este dominio todavía no está autorizado para iniciar sesión con Google.';
        if (codigo === 'auth/account-exists-with-different-credential') return 'Ese correo ya tiene una cuenta. Entra con el método que usaste al registrarte.';
        return 'No pudimos iniciar sesión con Google. Revisa tu conexión y vuelve a intentarlo.';
      }
    } : undefined,
    async completarPerfilGoogle(datos) {
      const cuenta = auth.currentUser;
      if (!perfilGoogle || !cuenta || cuenta.email !== perfilGoogle.correo) return 'Vuelve a iniciar sesión con Google.';
      const nombre = datos.nombre.trim();
      if (nombre.length < 3) return 'Escribe tu nombre.';
      if (datos.telefono.replace(/\D/g, '').length < 7) return 'Escribe tu teléfono.';
      if (!cargadas.includes('retos') || errores.retos) return 'No pudimos comprobar los retos publicados. Reintenta la carga.';
      if (contenido.retos.length > 0 && !contenido.retos.some((reto) => reto.id === datos.retoId)) return 'Elige tu reto.';
      try {
        const id = cuenta.uid;
        const ref = doc(db, 'usuarios', id);
        await runTransaction(db, async (transaccion) => {
          const anterior = await transaccion.get(ref);
          if (anterior.exists()) {
            if (!anterior.data().activo) transaccion.update(ref, { activo: true });
            return;
          }
          transaccion.set(ref, {
            id, nombre, correo: cuenta.email, telefono: datos.telefono.trim(),
            activo: true, rol: 'estudiante', codigo: id.toUpperCase(),
            ...(contenido.retos.length > 0 ? { retoId: datos.retoId } : {}),
          });
        });
        return null;
      } catch {
        return 'No pudimos guardar el perfil. Revisa tu conexión y vuelve a intentarlo.';
      }
    },
    usuarios: rol === 'admin' ? usuarios : [],
    asistencias: rol === 'admin' ? asistencias : asistencias.filter((item) => item.estudianteId === uid),
    async entrar(correo, clave) {
      try {
        const { user } = await signInWithEmailAndPassword(auth, correo.trim().toLowerCase(), clave);
        const perfil = await getDoc(doc(db, 'usuarios', user.uid));
        if (!perfil.data()?.activo) {
          await signOut(auth);
          return 'Esta cuenta no está activa. Regístrate con el mismo correo si necesitas recuperarla.';
        }
        return null;
      } catch {
        return 'No pudimos iniciar sesión. Revisa tus datos y tu conexión.';
      }
    },
    async registrar(datos) {
      const nombre = datos.nombre.trim();
      const correo = datos.correo.trim().toLowerCase();
      if (nombre.length < 3) return 'Escribe tu nombre.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return 'Escribe un correo válido.';
      if (datos.telefono.replace(/\D/g, '').length < 7) return 'Escribe tu teléfono.';
      if (datos.clave.length < 6) return 'La contraseña necesita al menos 6 caracteres.';
      if (!contenido.retos.some((reto) => reto.id === datos.retoId)) return 'Elige tu reto.';
      try {
        let cuenta;
        try {
          cuenta = await createUserWithEmailAndPassword(auth, correo, datos.clave);
        } catch (error) {
          if (!(error instanceof Error) || !('code' in error) || error.code !== 'auth/email-already-in-use') throw error;
          cuenta = await signInWithEmailAndPassword(auth, correo, datos.clave);
        }
        const id = cuenta.user.uid;
        const ref = doc(db, 'usuarios', id);
        await runTransaction(db, async (transaccion) => {
          const previo = await transaccion.get(ref);
          if (previo.exists()) {
            if (!previo.data().activo) transaccion.update(ref, { activo: true });
          } else {
            transaccion.set(ref, {
              id, nombre, correo, telefono: datos.telefono.trim(), activo: true,
              rol: 'estudiante', retoId: datos.retoId, codigo: id.toUpperCase(),
            });
          }
        });
        return null;
      } catch {
        await signOut(auth).catch(() => undefined);
        return 'No pudimos completar el registro. Revisa tus datos y tu conexión.';
      }
    },
    async salir() { await guardar(signOut(auth)); },
    desactivar() {
      if (uid) guardar(updateDoc(doc(db, 'usuarios', uid), { activo: false }).then(() => signOut(auth)));
    },
    publicarActividad: (dato) => publicar('actividades', dato),
    actualizarActividad: (dato) => guardar(setDoc(doc(db, 'actividades', dato.id), dato)),
    quitarActividad: (id) => guardar(deleteDoc(doc(db, 'actividades', id))),
    publicarPremio: (dato) => publicar('premios', dato),
    quitarPremio: (id) => guardar(deleteDoc(doc(db, 'premios', id))),
    publicarAnuncio: (dato) => publicar('anuncios', dato),
    guardarFicha: (coleccion, ficha, id) => id
      ? guardar(updateDoc(doc(db, coleccion, id), ficha))
      : publicar(coleccion, ficha),
    quitarAnuncio: (id) => guardar(deleteDoc(doc(db, 'anuncios', id))),
    guardarReto,
    crearReto: (dato) => guardarReto({
      ...dato, id: doc(collection(db, 'retos')).id, numero: String(contenido.retos.length + 1).padStart(2, '0'),
    }),
    asignarReto: (id, retoId) => guardar(updateDoc(doc(db, 'usuarios', id), { retoId })),
    buscarPase,
    async confirmarAsistencia(codigo) {
      const estudiante = buscarPase(codigo);
      if (!estudiante) return 'no';
      try {
        const referencia = doc(db, 'asistencias', estudiante.id);
        return await runTransaction(db, async (transaccion) => {
          if ((await transaccion.get(referencia)).exists()) return 'ya';
          transaccion.set(referencia, { id: estudiante.id, estudianteId: estudiante.id, cuando: new Date().toISOString() });
          return 'ok';
        });
      } catch {
        return 'error';
      }
    },
    restablecer() {
      guardar(Promise.all(colecciones.flatMap((nombre) => semilla[nombre].filter(
        (dato) => !contenido[nombre].some((actual) => actual.id === dato.id),
      ).map((dato) => runTransaction(db, async (transaccion) => {
        const ref = doc(db, nombre, dato.id);
        if ((await transaccion.get(ref)).exists()) return;
        if (nombre === 'retos') {
          const { publico, detalle } = separarReto(dato as Reto);
          transaccion.set(ref, publico);
          transaccion.set(doc(db, 'materiales', dato.id), detalle);
        } else {
          transaccion.set(ref, dato);
        }
      })))));
    },
  };

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}
