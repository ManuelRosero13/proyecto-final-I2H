import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useDatos } from '@/datos/Almacen';
import { Boton } from '@/components/Boton';
import { CampoTexto } from '@/components/CampoTexto';
import { FilaChips } from '@/components/Chip';
import { Encabezado, iniciales } from '@/components/Encabezado';
import { Pantalla } from '@/components/Pantalla';
import { colores, estilos } from '@/tema';

export default function PremiosAdmin() {
  const { sesion, premios, retos, publicarPremio, quitarPremio } = useDatos();
  const [titulo, setTitulo] = useState('');
  const [detalle, setDetalle] = useState('');
  const [lugar, setLugar] = useState('Teatro Calderón de la Barca');
  const [retoId, setRetoId] = useState('todos');
  const [error, setError] = useState<string | undefined>();
  const [guardando, setGuardando] = useState(false);
  const [confirmar, setConfirmar] = useState<string | null>(null);
  const opciones = [{ id: 'todos', texto: 'Todos' }, ...retos.map((reto) => ({ id: reto.id, texto: reto.titulo }))];

  return (
    <Pantalla>
      <Encabezado etiqueta="Publicar" titulo="Premios" alPerfil={() => router.push('/admin/perfil')} inicialesPerfil={iniciales(sesion?.nombre ?? '')} />
      <Text style={[estilos.nota, { marginBottom: 16 }]}>El estudiante ve los premios de su reto y los generales.</Text>
      <CampoTexto etiqueta="Premio" valor={titulo} alCambiar={setTitulo} />
      <CampoTexto etiqueta="Qué significa" valor={detalle} alCambiar={setDetalle} />
      <CampoTexto etiqueta="Dónde se entrega" valor={lugar} alCambiar={setLugar} error={error} />
      <Text style={[estilos.etiqueta, { marginBottom: 8 }]}>Quién lo ve</Text>
      <FilaChips opciones={opciones} valor={retoId} alElegir={setRetoId} />
      <View style={{ height: 16 }} />
      <Boton
        texto="Publicar premio"
        cargando={guardando}
        alPresionar={async () => {
          if (!titulo.trim() || !detalle.trim()) {
            setError('Escribe el premio y qué significa.');
            return;
          }
          setGuardando(true);
          const resultado = await publicarPremio({ titulo: titulo.trim(), detalle: detalle.trim(), lugar: lugar.trim() || 'Por confirmar', retoId });
          setGuardando(false);
          if (resultado === false) return;
          setTitulo('');
          setDetalle('');
          setError(undefined);
        }}
      />
      <Text style={[estilos.kicker, { marginTop: 32 }]}>Ya publicados</Text>
      {premios.map((premio) => (
        <View key={premio.id} style={{ borderTopWidth: 1, borderTopColor: colores.borde, paddingVertical: 12 }}>
          <Text style={estilos.encabezado}>{premio.titulo}</Text>
          <Text style={estilos.cuerpo}>{premio.detalle}</Text>
          <Text style={estilos.nota}>
            {premio.lugar} · {opciones.find((opcion) => opcion.id === premio.retoId)?.texto}
          </Text>
          <Pressable
            onPress={() => {
              if (confirmar === premio.id) {
                quitarPremio(premio.id);
                setConfirmar(null);
              } else setConfirmar(premio.id);
            }}
            accessibilityRole="button"
            style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}
          >
            <Text style={{ color: colores.error, fontFamily: estilos.encabezado.fontFamily, fontSize: 15 }}>{confirmar === premio.id ? 'Sí, quitar' : 'Quitar'}</Text>
          </Pressable>
        </View>
      ))}
    </Pantalla>
  );
}
