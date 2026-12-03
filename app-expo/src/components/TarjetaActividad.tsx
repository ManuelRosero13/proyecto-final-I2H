import { Pressable, Text, View } from 'react-native';
import { colores, estilos, fuentes } from '@/tema';
import type { Actividad, EstadoActividad } from '@/tipos';

export function TarjetaActividad({
  actividad,
  estado,
  alLlegar,
  bloqueada,
}: {
  actividad: Actividad;
  estado: EstadoActividad;
  alLlegar?: () => void;
  bloqueada?: boolean;
}) {
  const pasada = estado === 'pasada';
  const ahora = estado === 'ahora' && !bloqueada;
  return (
    <View style={{ flexDirection: 'row', gap: 12, paddingVertical: 12, borderTopWidth: 1, borderTopColor: colores.borde }}>
      <Text style={[estilos.hora, pasada && { color: colores.textoSuave }, ahora && { color: colores.acento }]}>{actividad.hora}</Text>
      <View style={{ flex: 1 }}>
        <Text style={[estilos.encabezado, pasada && { color: colores.textoSuave }]}>{actividad.titulo}</Text>
        {ahora ? (
          <Text style={{ color: colores.acento, fontFamily: fuentes.fuerte, fontSize: 13, marginTop: 2 }}>● EN CURSO</Text>
        ) : null}
        <Text style={[estilos.nota, { marginTop: 2 }]}>
          {bloqueada ? 'Sala y guía cuando confirmen tu asistencia.' : actividad.lugar}
        </Text>
        {!pasada && !bloqueada && alLlegar ? (
          <Pressable onPress={alLlegar} accessibilityRole="button" accessibilityLabel={`Cómo llegar a ${actividad.lugar}`} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
            <Text style={{ color: colores.primario, fontFamily: fuentes.fuerte, fontSize: 15 }}>Cómo llegar</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
