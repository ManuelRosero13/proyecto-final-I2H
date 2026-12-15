import { Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useDatos } from '@/datos/Almacen';
import { Encabezado, iniciales } from '@/components/Encabezado';
import { EstadoPantalla } from '@/components/EstadoPantalla';
import { Pantalla } from '@/components/Pantalla';
import { noobyAnuncios } from '@/marca';
import { colores, espacio, estilos, fuentes } from '@/tema';

export default function AnunciosEstudiante() {
  const { anuncios, sesion } = useDatos();
  const ordenados = [...anuncios].sort((a, b) => Number(b.urgente) - Number(a.urgente));

  return (
    <Pantalla>
      <Encabezado etiqueta="Anuncios" titulo="Lo último" alPerfil={() => router.push('/estudiante/perfil')} inicialesPerfil={iniciales(sesion?.nombre ?? '')} />
      {ordenados.length > 0 ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: espacio.m, marginBottom: espacio.m }}>
          <Image source={noobyAnuncios} style={{ width: 60, height: 64 }} contentFit="contain" accessible={false} />
          <Text style={[estilos.nota, { flex: 1 }]}>Avisos de la organización</Text>
        </View>
      ) : null}
      {ordenados.length === 0 ? (
        <EstadoPantalla tipo="vacio" esperaContenido mensaje="Todavía no hay avisos. Vuelve más tarde para ver las novedades." />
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
