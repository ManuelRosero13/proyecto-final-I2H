import { Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Encabezado } from '@/components/Encabezado';
import { EstadoPantalla } from '@/components/EstadoPantalla';
import { Pantalla } from '@/components/Pantalla';
import { useDatos } from '@/datos/Almacen';
import { colores, espacio, estilos } from '@/tema';
import type { ColeccionFichas } from '@/tipos';

export function FichasEvento({ coleccion, titulo, mensajeVacio }: {
  coleccion: ColeccionFichas;
  titulo: string;
  mensajeVacio: string;
}) {
  const datos = useDatos();
  const fichas = datos[coleccion].filter((ficha) => coleccion !== 'mentores' || !ficha.retoId || ficha.retoId === datos.sesion?.retoId);
  return (
    <Pantalla>
      <Encabezado etiqueta="Evento" titulo={titulo} />
      {fichas.length === 0 ? <EstadoPantalla tipo="vacio" esperaContenido mensaje={mensajeVacio} /> : null}
      <View style={{ gap: espacio.m }}>
        {fichas.map(({ id, nombre, detalle, imagen }) => (
          <View key={id} style={{ backgroundColor: colores.superficie, borderColor: colores.borde, borderWidth: 1, padding: espacio.m, gap: espacio.s }}>
            {imagen ? <Image source={imagen} style={{ width: '100%', height: 128 }} contentFit="contain" accessibilityLabel={`Imagen de ${nombre}`} /> : null}
            <Text style={estilos.encabezado}>{nombre}</Text>
            <Text style={estilos.cuerpo}>{detalle}</Text>
          </View>
        ))}
      </View>
    </Pantalla>
  );
}
