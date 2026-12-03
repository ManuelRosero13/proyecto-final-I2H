import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { useDatos } from '@/datos/Almacen';
import { Encabezado } from '@/components/Encabezado';
import { EstadoPantalla } from '@/components/EstadoPantalla';
import { Pantalla } from '@/components/Pantalla';
import { colores, estilos, fuentes } from '@/tema';

export default function AnunciosEstudiante() {
  const { anuncios } = useDatos();
  const ordenados = [...anuncios].sort((a, b) => Number(b.urgente) - Number(a.urgente));

  return (
    <Pantalla>
      <Encabezado etiqueta="Organización" titulo="Avisos" alVolver={() => router.back()} />
      {ordenados.length === 0 ? (
        <EstadoPantalla tipo="vacio" mensaje="Todavía no hay avisos. Te avisamos apenas haya uno." />
      ) : (
        ordenados.map((anuncio) => (
          <View
            key={anuncio.id}
            style={{
              backgroundColor: colores.superficie,
              borderWidth: 1,
              borderColor: colores.borde,
              borderLeftWidth: anuncio.urgente ? 6 : 1,
              borderLeftColor: anuncio.urgente ? colores.acento : colores.borde,
              padding: 16,
              marginBottom: 12,
            }}
          >
            {anuncio.urgente ? <Text style={{ color: colores.acento, fontFamily: fuentes.fuerte, fontSize: 13 }}>! URGENTE</Text> : null}
            <Text style={estilos.encabezado}>{anuncio.titulo}</Text>
            <Text style={[estilos.cuerpo, { marginTop: 4 }]}>{anuncio.mensaje}</Text>
            <Text style={estilos.nota}>{anuncio.cuando}</Text>
          </View>
        ))
      )}
    </Pantalla>
  );
}
