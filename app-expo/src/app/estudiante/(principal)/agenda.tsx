import { useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { tieneAcceso, useDatos } from '@/datos/Almacen';
import { Encabezado, iniciales } from '@/components/Encabezado';
import { EstadoPantalla } from '@/components/EstadoPantalla';
import { FilaChips } from '@/components/Chip';
import { Pantalla } from '@/components/Pantalla';
import { TarjetaActividad } from '@/components/TarjetaActividad';
import { compararActividades, diaDelEvento, DIAS, estadoDe, paraReto, useAhora } from '@/datos/tiempo';
import { noobyAgenda } from '@/marca';
import { espacio, estilos } from '@/tema';
import type { Dia } from '@/tipos';

export default function Agenda() {
  const { sesion, retos, actividades, asistencias } = useDatos();
  const acceso = tieneAcceso(asistencias, sesion?.id);
  const ahora = useAhora();
  const [dia, setDia] = useState<Dia>(diaDelEvento(ahora));
  const reto = retos.find((item) => item.id === sesion?.retoId);
  const delDia = paraReto(actividades, sesion?.retoId)
    .filter((actividad) => actividad.dia === dia)
    .sort(compararActividades);

  return (
    <Pantalla>
      <Encabezado
        etiqueta="Agenda"
        titulo="Tres días"
        alPerfil={() => router.push('/estudiante/perfil')}
        inicialesPerfil={iniciales(sesion?.nombre ?? '')}
      />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: espacio.m, marginBottom: espacio.l }}>
        <Image source={noobyAgenda} style={{ width: 60, height: 64 }} contentFit="contain" accessible={false} />
        <Text style={[estilos.nota, { flex: 1 }]}>
          General{reto ? ` y ${reto.titulo}` : ''}. 19–21 de febrero de 2027.
        </Text>
      </View>
      <FilaChips opciones={DIAS} valor={dia} alElegir={(id) => setDia(id as Dia)} marca="lima" />
      <View style={{ marginTop: 16 }}>
        {delDia.length === 0 ? (
          <EstadoPantalla tipo="vacio" esperaContenido mensaje="Este día no tienes actividades. Revisa los otros días." />
        ) : (
          delDia.map((actividad) => (
            <TarjetaActividad
              key={actividad.id}
              actividad={actividad}
              estado={estadoDe(actividad, ahora)}
              bloqueada={Boolean(actividad.reservado) && !acceso}
              alLlegar={() => router.push({ pathname: '/estudiante/mapa', params: { edificio: actividad.edificioId } })}
            />
          ))
        )}
      </View>
    </Pantalla>
  );
}
