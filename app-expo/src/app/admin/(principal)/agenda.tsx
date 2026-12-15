import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useDatos } from '@/datos/Almacen';
import { Boton } from '@/components/Boton';
import { CampoTexto } from '@/components/CampoTexto';
import { FilaChips } from '@/components/Chip';
import { Encabezado, iniciales } from '@/components/Encabezado';
import { Pantalla } from '@/components/Pantalla';
import { edificios } from '@/datos/campus';
import { compararActividades, DIAS, horaValida } from '@/datos/tiempo';
import { colores, estilos } from '@/tema';
import type { Actividad, Dia } from '@/tipos';

const VACIO = { dia: 'vie' as Dia, hora: '09:00', fin: '10:00', titulo: '', lugar: '', edificioId: 'hall', retoId: 'todos', reservado: false };

export default function AgendaAdmin() {
  const { sesion, actividades, retos, publicarActividad, actualizarActividad, quitarActividad } = useDatos();
  const [form, setForm] = useState(VACIO);
  const [editando, setEditando] = useState<string | null>(null);
  const [error, setError] = useState<string | undefined>();
  const [guardando, setGuardando] = useState(false);
  const [confirmar, setConfirmar] = useState<string | null>(null);

  const opcionesReto = [{ id: 'todos', texto: 'Todos' }, ...retos.map((reto) => ({ id: reto.id, texto: reto.titulo }))];
  const opcionesLugar = edificios.map((edificio) => ({ id: edificio.id, texto: edificio.nombre }));

  function cambiar<K extends keyof typeof form>(campo: K, valor: (typeof form)[K]) {
    setForm((actual) => ({ ...actual, [campo]: valor }));
  }

  async function guardar() {
    if (!form.titulo.trim()) {
      setError('Escribe el nombre de la actividad.');
      return;
    }
    if (!horaValida(form.hora) || !horaValida(form.fin)) {
      setError('Usa la hora en formato 09:00.');
      return;
    }
    if (form.fin <= form.hora) {
      setError('La hora de fin tiene que ser después del inicio.');
      return;
    }
    if (!form.lugar.trim()) {
      setError('Escribe el lugar.');
      return;
    }
    const datos = { ...form, titulo: form.titulo.trim(), lugar: form.lugar.trim() };
    setGuardando(true);
    const resultado = editando ? await actualizarActividad({ ...datos, id: editando }) : await publicarActividad(datos);
    setGuardando(false);
    if (resultado === false) return;
    setForm(VACIO);
    setEditando(null);
    setError(undefined);
  }

  function editar(actividad: Actividad) {
    setEditando(actividad.id);
    setForm({
      dia: actividad.dia,
      hora: actividad.hora,
      fin: actividad.fin,
      titulo: actividad.titulo,
      lugar: actividad.lugar,
      edificioId: actividad.edificioId,
      retoId: actividad.retoId,
      reservado: Boolean(actividad.reservado),
    });
    setError(undefined);
  }

  const lista = [...actividades].sort(compararActividades);

  return (
    <Pantalla>
      <Encabezado
        etiqueta={editando ? 'Editando' : 'Publicar'}
        titulo="Agenda"
        alPerfil={() => router.push('/admin/perfil')}
        inicialesPerfil={iniciales(sesion?.nombre ?? '')}
      />
      <Text style={[estilos.nota, { marginBottom: 16 }]}>
        Lo de todos se ve siempre. Lo marcado como solo con asistencia oculta la sala hasta el check-in.
      </Text>
      <Text style={[estilos.etiqueta, { marginBottom: 8 }]}>Día</Text>
      <FilaChips opciones={DIAS} valor={form.dia} alElegir={(id) => cambiar('dia', id as Dia)} marca="lima" />
      <View style={{ height: 16 }} />
      <CampoTexto etiqueta="Empieza" valor={form.hora} alCambiar={(valor) => cambiar('hora', valor)} capitalizacion="none" ayuda="Formato 09:00" />
      <CampoTexto etiqueta="Termina" valor={form.fin} alCambiar={(valor) => cambiar('fin', valor)} capitalizacion="none" />
      <CampoTexto etiqueta="Actividad" valor={form.titulo} alCambiar={(valor) => cambiar('titulo', valor)} />
      <CampoTexto etiqueta="Lugar que se lee" valor={form.lugar} alCambiar={(valor) => cambiar('lugar', valor)} ayuda="Por ejemplo: Newton · sala 2" error={error} />
      <Text style={[estilos.etiqueta, { marginBottom: 8 }]}>Edificio del mapa</Text>
      <FilaChips opciones={opcionesLugar} valor={form.edificioId} alElegir={(id) => cambiar('edificioId', id)} />
      <Text style={[estilos.etiqueta, { marginTop: 16, marginBottom: 8 }]}>Quién la ve</Text>
      <FilaChips opciones={opcionesReto} valor={form.retoId} alElegir={(id) => cambiar('retoId', id)} />
      <Text style={[estilos.etiqueta, { marginTop: 16, marginBottom: 8 }]}>Acceso</Text>
      <FilaChips
        opciones={[
          { id: 'no', texto: 'Siempre visible' },
          { id: 'si', texto: 'Solo con asistencia' },
        ]}
        valor={form.reservado ? 'si' : 'no'}
        alElegir={(id) => cambiar('reservado', id === 'si')}
      />
      <View style={{ height: 16 }} />
      <Boton texto={editando ? 'Guardar cambios' : 'Publicar en la agenda'} cargando={guardando} alPresionar={guardar} />
      {editando ? (
        <View style={{ marginTop: 12 }}>
          <Boton
            texto="Cancelar edición"
            variante="secundario"
            alPresionar={() => {
              setEditando(null);
              setForm(VACIO);
              setError(undefined);
            }}
          />
        </View>
      ) : null}

      <Text style={[estilos.kicker, { marginTop: 32 }]}>Ya publicadas</Text>
      {lista.map((actividad) => (
        <View key={actividad.id} style={{ borderTopWidth: 1, borderTopColor: colores.borde, paddingVertical: 12 }}>
          <Text style={estilos.hora}>{actividad.hora}</Text>
          <Text style={estilos.encabezado}>{actividad.titulo}</Text>
          <Text style={estilos.nota}>
            {DIAS.find((dia) => dia.id === actividad.dia)?.texto} · {actividad.lugar} · {opcionesReto.find((opcion) => opcion.id === actividad.retoId)?.texto}
            {actividad.reservado ? ' · Solo con asistencia' : ''}
          </Text>
          <View style={{ flexDirection: 'row', gap: 16, marginTop: 4 }}>
            <Pressable onPress={() => editar(actividad)} accessibilityRole="button" style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text style={{ color: colores.primario, fontFamily: estilos.encabezado.fontFamily, fontSize: 15 }}>Editar</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                if (confirmar === actividad.id) {
                  quitarActividad(actividad.id);
                  setConfirmar(null);
                  if (editando === actividad.id) {
                    setEditando(null);
                    setForm(VACIO);
                  }
                } else setConfirmar(actividad.id);
              }}
              accessibilityRole="button"
              style={{ minHeight: 44, justifyContent: 'center' }}
            >
              <Text style={{ color: colores.error, fontFamily: estilos.encabezado.fontFamily, fontSize: 15 }}>
                {confirmar === actividad.id ? 'Sí, quitar' : 'Quitar'}
              </Text>
            </Pressable>
          </View>
        </View>
      ))}
    </Pantalla>
  );
}
