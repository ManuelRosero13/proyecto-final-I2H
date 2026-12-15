import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useDatos } from '@/datos/Almacen';
import { Boton } from '@/components/Boton';
import { CampoTexto } from '@/components/CampoTexto';
import { FilaChips } from '@/components/Chip';
import { Encabezado } from '@/components/Encabezado';
import { Pantalla } from '@/components/Pantalla';
import { edificios } from '@/datos/campus';
import { colores, estilos } from '@/tema';
import type { Reto } from '@/tipos';

const VACIO = { titulo: '', resumen: '', queHacer: '', categorias: '', edificioId: 'newton', sala: 'Sala 1', material: '' };

export default function RetosAdmin() {
  const { retos, guardarReto, crearReto } = useDatos();
  const [seleccion, setElegido] = useState<string>();
  const elegido = seleccion ?? retos[0]?.id ?? 'nuevo';
  const actual = retos.find((reto) => reto.id === elegido);
  const [borrador, setForm] = useState<typeof VACIO>();
  const form = borrador ?? (actual ? aForm(actual) : VACIO);
  const [error, setError] = useState<string | undefined>();
  const [aviso, setAviso] = useState<string | undefined>();
  const [guardando, setGuardando] = useState(false);
  const lugares = edificios.map((edificio) => ({ id: edificio.id, texto: edificio.nombre }));
  function cargar(id: string) {
    setElegido(id);
    setError(undefined);
    setForm(undefined);
  }

  async function guardar() {
    if (!form.titulo.trim() || !form.resumen.trim() || !form.queHacer.trim() || !form.material.trim()) {
      setError('Escribe el título, el resumen, qué hay que hacer y el material de quien pagó.');
      return;
    }
    const categorias = form.categorias
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    const datos = {
      titulo: form.titulo.trim(),
      resumen: form.resumen.trim(),
      queHacer: form.queHacer.trim(),
      categorias: categorias.length ? categorias : ['General'],
      edificioId: form.edificioId,
      sala: form.sala.trim() || 'Sala 1',
      material: form.material.trim(),
    };
    setAviso(undefined);
    setGuardando(true);
    const resultado = elegido === 'nuevo' ? await crearReto(datos) : actual && await guardarReto({ ...actual, ...datos });
    setGuardando(false);
    if (resultado === false) return;
    setError(undefined);
    setAviso(elegido === 'nuevo' ? 'Reto creado. Asígnale estudiantes desde el panel.' : 'Cambios guardados.');
  }

  return (
    <Pantalla>
      <Encabezado etiqueta="Contenido" titulo="Retos" alVolver={() => router.back()} />
      <Text style={[estilos.nota, { marginBottom: 16 }]}>El estudiante solo ve el reto que tiene asignado.</Text>
      <FilaChips
        opciones={[...retos.map((reto) => ({ id: reto.id, texto: reto.titulo })), { id: 'nuevo', texto: 'Nuevo' }]}
        valor={elegido}
        alElegir={cargar}
      />
      <View style={{ height: 16 }} />
      <CampoTexto etiqueta="Nombre del reto" valor={form.titulo} alCambiar={(valor) => setForm({ ...form, titulo: valor })} />
      <CampoTexto etiqueta="Resumen del inicio" valor={form.resumen} alCambiar={(valor) => setForm({ ...form, resumen: valor })} />
      <CampoTexto etiqueta="Qué hay que hacer" valor={form.queHacer} alCambiar={(valor) => setForm({ ...form, queHacer: valor })} />
      <CampoTexto
        etiqueta="Material de quien pagó"
        valor={form.material}
        alCambiar={(valor) => setForm({ ...form, material: valor })}
        ayuda="Se ve después de confirmar la asistencia: tutorías, entrega y criterios."
      />
      <CampoTexto etiqueta="Categorías" valor={form.categorias} alCambiar={(valor) => setForm({ ...form, categorias: valor })} ayuda="Sepáralas con coma." error={error} />
      <CampoTexto etiqueta="Sala" valor={form.sala} alCambiar={(valor) => setForm({ ...form, sala: valor })} />
      <Text style={[estilos.etiqueta, { marginBottom: 8 }]}>Dónde es la mentoría</Text>
      <FilaChips opciones={lugares} valor={form.edificioId} alElegir={(id) => setForm({ ...form, edificioId: id })} />
      <View style={{ height: 16 }} />
      <Boton texto={elegido === 'nuevo' ? 'Crear reto' : 'Guardar reto'} cargando={guardando} alPresionar={guardar} />
      {aviso ? <Text style={[estilos.nota, { marginTop: 12 }]}>{aviso}</Text> : null}
      {elegido !== 'nuevo' ? (
        <Pressable onPress={() => cargar('nuevo')} accessibilityRole="button" style={{ minHeight: 44, justifyContent: 'center', marginTop: 8 }}>
          <Text style={{ color: colores.primario, fontFamily: estilos.encabezado.fontFamily, fontSize: 15 }}>Crear otro reto</Text>
        </Pressable>
      ) : null}
    </Pantalla>
  );
}

function aForm(reto: Reto) {
  return {
    titulo: reto.titulo,
    resumen: reto.resumen,
    queHacer: reto.queHacer,
    categorias: reto.categorias.join(', '),
    edificioId: reto.edificioId,
    sala: reto.sala,
    material: reto.material ?? '',
  };
}
