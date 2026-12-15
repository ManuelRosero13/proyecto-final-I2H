import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { useDatos } from '@/datos/Almacen';
import { Encabezado } from '@/components/Encabezado';
import { EstadoPantalla } from '@/components/EstadoPantalla';
import { Pantalla } from '@/components/Pantalla';
import { paraReto } from '@/datos/tiempo';
import { colores, estilos } from '@/tema';

export default function PremiosEstudiante() {
  const { sesion, premios, retos } = useDatos();
  const reto = retos.find((item) => item.id === sesion?.retoId);
  const propios = paraReto(premios, sesion?.retoId);

  return (
    <Pantalla>
      <Encabezado etiqueta={reto ? `Reto ${reto.titulo}` : 'Premios'} titulo="Premios" alVolver={() => router.back()} />
      {propios.length === 0 ? (
        <EstadoPantalla tipo="vacio" esperaContenido mensaje="Todavía no hay premios. Vuelve más tarde para revisar las novedades." />
      ) : (
        propios.map((premio) => (
          <View key={premio.id} style={{ borderTopWidth: 1, borderTopColor: colores.borde, paddingVertical: 14 }}>
            <Text style={estilos.encabezado}>{premio.titulo}</Text>
            <Text style={[estilos.cuerpo, { marginTop: 4 }]}>{premio.detalle}</Text>
            <Text style={estilos.nota}>{premio.lugar}</Text>
          </View>
        ))
      )}
    </Pantalla>
  );
}
