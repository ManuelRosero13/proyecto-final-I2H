import { useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { Boton } from '@/components/Boton';
import { CampoTexto } from '@/components/CampoTexto';
import { FilaChips } from '@/components/Chip';
import { Encabezado } from '@/components/Encabezado';
import { EstadoPantalla, FilaEnlace } from '@/components/EstadoPantalla';
import { Pantalla } from '@/components/Pantalla';
import { useDatos } from '@/datos/Almacen';
import { colores, espacio, estilos } from '@/tema';
import type { ColeccionFichas } from '@/tipos';

type Props = {
  coleccion: ColeccionFichas;
  titulo: string;
  etiquetaNombre: string;
  etiquetaDetalle: string;
};

export function GestionFichas({ coleccion, titulo, etiquetaNombre, etiquetaDetalle }: Props) {
  const datos = useDatos();
  const [id, cambiarId] = useState<string>();
  const [nombre, cambiarNombre] = useState('');
  const [detalle, cambiarDetalle] = useState('');
  const [retoId, cambiarReto] = useState('');
  const [imagen, cambiarImagen] = useState<string | null>(null);
  const [seleccionando, cambiarSeleccionando] = useState(false);
  const [errorImagen, cambiarErrorImagen] = useState('');
  const [guardando, cambiarGuardando] = useState(false);
  const [validar, cambiarValidar] = useState(false);
  const [confirmacion, cambiarConfirmacion] = useState('');
  const ocupado = guardando || seleccionando;
  const esMentor = coleccion === 'mentores';

  function limpiar() {
    cambiarId(undefined);
    cambiarNombre('');
    cambiarDetalle('');
    cambiarReto('');
    cambiarImagen(null);
    cambiarErrorImagen('');
    cambiarValidar(false);
    cambiarConfirmacion('');
  }

  async function elegirImagen() {
    if (ocupado) return;
    cambiarSeleccionando(true);
    cambiarErrorImagen('');
    try {
      const resultado = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });
      if (resultado.canceled) return;
      const foto = resultado.assets[0];
      const editor = ImageManipulator.manipulate(foto.uri);
      if (Math.max(foto.width, foto.height) > 640) {
        editor.resize(foto.width >= foto.height ? { width: 640 } : { height: 640 });
      }
      const salida = await editor.renderAsync();
      const archivo = await salida.saveAsync({ format: SaveFormat.JPEG, compress: 0.65, base64: true });
      const uri = `data:image/jpeg;base64,${archivo.base64 ?? ''}`;
      if (!archivo.base64 || uri.length > 200000) {
        cambiarErrorImagen('La imagen es demasiado grande. Elige una versión más pequeña.');
        return;
      }
      cambiarImagen(uri);
    } catch {
      cambiarErrorImagen('No pudimos abrir esa imagen. Prueba con otra.');
    } finally {
      cambiarSeleccionando(false);
    }
  }

  async function guardar() {
    if (ocupado) return;
    cambiarValidar(true);
    cambiarConfirmacion('');
    const ficha = { nombre: nombre.trim(), detalle: detalle.trim() };
    if (!ficha.nombre || !ficha.detalle) return;
    cambiarGuardando(true);
    try {
      const cambios = esMentor ? { ...ficha, retoId: retoId || null } : { ...ficha, imagen };
      if (await datos.guardarFicha(coleccion, cambios, id) === false) return;
      limpiar();
      cambiarConfirmacion(id ? 'Cambios guardados.' : 'Ficha publicada.');
    } finally {
      cambiarGuardando(false);
    }
  }

  return (
    <Pantalla>
      <Encabezado etiqueta="Admin" titulo={titulo} alVolver={() => router.back()} />
      <Text style={[estilos.kicker, { marginBottom: espacio.m }]}>{id ? 'Editar ficha' : 'Nueva ficha'}</Text>
      <CampoTexto etiqueta={etiquetaNombre} valor={nombre} alCambiar={cambiarNombre} maximo={120} bloqueado={guardando} error={validar && !nombre.trim() ? 'Completa este campo.' : undefined} />
      <CampoTexto etiqueta={etiquetaDetalle} valor={detalle} alCambiar={cambiarDetalle} maximo={500} multilinea bloqueado={guardando} error={validar && !detalle.trim() ? 'Completa este campo.' : undefined} />
      {esMentor ? (
        <View style={{ gap: espacio.s, marginBottom: espacio.m }}>
          <Text style={estilos.etiqueta}>Reto del mentor</Text>
          <FilaChips
            opciones={[{ id: '', texto: 'General' }, ...datos.retos.map((reto) => ({ id: reto.id, texto: reto.titulo }))]}
            valor={retoId}
            alElegir={(valor) => { if (!ocupado) cambiarReto(valor); }}
          />
        </View>
      ) : (
        <View style={{ gap: espacio.s, marginBottom: espacio.m }}>
          {imagen ? <Image source={imagen} style={{ width: '100%', height: 128 }} contentFit="contain" accessibilityLabel="Vista previa del auspiciante" /> : null}
          <Boton texto={imagen ? 'Cambiar imagen' : 'Elegir imagen'} alPresionar={elegirImagen} variante="secundario" cargando={seleccionando} deshabilitado={guardando} />
          {imagen ? <Boton texto="Quitar imagen" alPresionar={() => { cambiarImagen(null); cambiarErrorImagen(''); }} variante="secundario" deshabilitado={ocupado} /> : null}
          {errorImagen ? <Text accessibilityRole="alert" style={[estilos.nota, { color: colores.error }]}>{errorImagen}</Text> : null}
        </View>
      )}
      <View style={{ gap: espacio.s }}>
        <Boton texto={id ? 'Guardar cambios' : 'Publicar ficha'} alPresionar={guardar} cargando={guardando} deshabilitado={seleccionando} />
        {id ? <Boton texto="Cancelar edición" alPresionar={limpiar} variante="secundario" deshabilitado={ocupado} /> : null}
        {confirmacion ? <Text accessibilityLiveRegion="polite" style={[estilos.nota, { color: colores.acento }]}>{confirmacion}</Text> : null}
      </View>
      <Text style={[estilos.kicker, { marginTop: espacio.l }]}>Fichas publicadas</Text>
      {datos[coleccion].length === 0 ? <EstadoPantalla tipo="vacio" esperaContenido mensaje="Todavía no hay fichas publicadas." /> : null}
      {datos[coleccion].map((ficha) => (
        <FilaEnlace key={ficha.id} titulo={ficha.nombre} detalle="Editar ficha" alPresionar={() => {
          if (ocupado) return;
          limpiar();
          cambiarId(ficha.id);
          cambiarNombre(ficha.nombre);
          cambiarDetalle(ficha.detalle);
          cambiarReto(ficha.retoId ?? '');
          cambiarImagen(ficha.imagen ?? null);
        }} />
      ))}
    </Pantalla>
  );
}
