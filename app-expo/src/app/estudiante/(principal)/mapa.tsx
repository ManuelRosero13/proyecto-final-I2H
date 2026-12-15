import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as Linking from 'expo-linking';
import { Image } from 'expo-image';
import { useDatos } from '@/datos/Almacen';
import { Boton } from '@/components/Boton';
import { Encabezado, iniciales } from '@/components/Encabezado';
import { MapaCampus } from '@/components/MapaCampus';
import { Pantalla } from '@/components/Pantalla';
import { edificioPorId, edificios } from '@/datos/campus';
import { elegirSiguiente, paraReto, useAhora } from '@/datos/tiempo';
import { noobyMapa } from '@/marca';
import { colores, espacio, estilos, fuentes } from '@/tema';

export default function Mapa() {
  const { sesion, actividades } = useDatos();
  const ahora = useAhora();
  const params = useLocalSearchParams<{ edificio?: string }>();
  const siguientes = elegirSiguiente(paraReto(actividades, sesion?.retoId), ahora);
  const [elegido, setElegido] = useState(typeof params.edificio === 'string' ? params.edificio : siguientes?.actividad.edificioId ?? 'porteria');

  useEffect(() => {
    if (typeof params.edificio === 'string') setElegido(params.edificio);
  }, [params.edificio]);

  const edificio = edificioPorId(elegido);
  const esSiguiente = siguientes?.actividad.edificioId === edificio.id;
  const consulta = encodeURIComponent(edificio.busqueda);

  return (
    <Pantalla>
      <Encabezado
        etiqueta="Campus Cumbayá"
        titulo="Mapa"
        alPerfil={() => router.push('/estudiante/perfil')}
        inicialesPerfil={iniciales(sesion?.nombre ?? '')}
      />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: espacio.m, marginBottom: espacio.l }}>
        <Image source={noobyMapa} style={{ width: 56, height: 64 }} contentFit="contain" accessible={false} />
        <Text style={[estilos.nota, { flex: 1 }]}>
          Toca un pin o elige un lugar en Espacios para consultar cómo llegar desde la portería.
        </Text>
      </View>

      {siguientes ? (
        <View style={{ marginBottom: 16 }}>
          <Text style={estilos.kicker}>{esSiguiente && siguientes.estado === 'ahora' ? 'En curso' : esSiguiente ? 'Siguiente' : 'Elegiste'}</Text>
          <Text style={[estilos.encabezado, { marginTop: 6 }]}>
            {esSiguiente ? siguientes.actividad.titulo : edificio.nombre}
          </Text>
          <Text style={estilos.nota}>{esSiguiente ? `${siguientes.actividad.hora} · ${siguientes.actividad.lugar}` : edificio.uso}</Text>
          {!esSiguiente ? (
            <Pressable
              onPress={() => setElegido(siguientes.actividad.edificioId)}
              accessibilityRole="button"
              style={{ minHeight: 44, justifyContent: 'center' }}
            >
              <Text style={{ color: colores.primario, fontFamily: fuentes.fuerte, fontSize: 15 }}>Volver a la siguiente actividad</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      <MapaCampus elegido={edificio.id} alElegir={setElegido} />

      <Text style={[estilos.kicker, { marginTop: 20 }]}>Cómo llegar</Text>
      <Text style={[estilos.encabezado, { marginTop: 6 }]}>
        {edificio.numero} · {edificio.nombre}
      </Text>
      {edificio.pasos.map((paso, indice) => (
        <View key={paso} style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
          <Text style={estilos.hora}>{String(indice + 1).padStart(2, '0')}</Text>
          <Text style={[estilos.cuerpo, { flex: 1 }]}>{paso}</Text>
        </View>
      ))}
      <View style={{ marginTop: 20 }}>
        <Boton texto="Abrir en Google Maps" variante="secundario" alPresionar={() => Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${consulta}`)} />
      </View>

      <Text style={[estilos.kicker, { marginTop: 28 }]}>Espacios</Text>
      {edificios.map((item) => {
        const activo = item.id === edificio.id;
        return (
          <Pressable
            key={item.id}
            onPress={() => setElegido(item.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: activo }}
            accessibilityLabel={`${item.numero} ${item.nombre}, ${item.uso}`}
            style={{ minHeight: 52, borderTopWidth: 1, borderTopColor: colores.borde, justifyContent: 'center', paddingVertical: 8 }}
          >
            <Text style={[estilos.encabezado, activo && { color: colores.acento }]}>
              {activo ? '● ' : ''}
              {item.numero} {item.nombre}
            </Text>
            <Text style={estilos.nota}>{item.uso}</Text>
          </Pressable>
        );
      })}
    </Pantalla>
  );
}
