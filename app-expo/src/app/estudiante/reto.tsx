import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { tieneAcceso, useDatos } from '@/datos/Almacen';
import { Boton } from '@/components/Boton';
import { Chip } from '@/components/Chip';
import { Encabezado } from '@/components/Encabezado';
import { Pantalla } from '@/components/Pantalla';
import { edificioPorId } from '@/datos/campus';
import { paraReto } from '@/datos/tiempo';
import { colores, estilos } from '@/tema';

export default function RetoEstudiante() {
  const { sesion, retos, premios, asistencias } = useDatos();
  const acceso = tieneAcceso(asistencias, sesion?.id);
  const reto = retos.find((item) => item.id === sesion?.retoId);
  const edificio = reto ? edificioPorId(reto.edificioId) : null;
  const propios = paraReto(premios, sesion?.retoId);

  if (!reto) {
    return (
      <Pantalla>
        <Encabezado etiqueta="Tu reto" titulo="Sin reto" alVolver={() => router.back()} />
        <Text style={estilos.cuerpo}>Pídele a la organización que te asigne un reto.</Text>
      </Pantalla>
    );
  }

  return (
    <Pantalla>
      <Encabezado etiqueta={`Reto ${reto.numero}`} titulo={reto.titulo} alVolver={() => router.back()} />
      <Text style={estilos.cuerpo}>{acceso ? reto.queHacer : reto.resumen}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
        {reto.categorias.map((categoria) => (
          <Chip key={categoria} texto={categoria} />
        ))}
      </View>
      {acceso ? (
        <View>
          <View style={{ borderTopWidth: 1, borderTopColor: colores.borde, marginTop: 20, paddingTop: 16 }}>
            <Text style={estilos.etiqueta}>Mentoría</Text>
            <Text style={[estilos.encabezado, { marginTop: 6 }]}>
              {edificio?.nombre} · {reto.sala}
            </Text>
            <Text style={[estilos.cuerpo, { marginTop: 8 }]}>{reto.material}</Text>
          </View>
          <View style={{ marginTop: 16 }}>
            <Boton texto="Cómo llegar" alPresionar={() => router.push({ pathname: '/estudiante/mapa', params: { edificio: reto.edificioId } })} />
          </View>
        </View>
      ) : (
        <View style={{ borderWidth: 1, borderColor: colores.borde, marginTop: 20, padding: 16 }}>
          <Text style={estilos.kicker}>Acceso de pago</Text>
          <Text style={[estilos.encabezado, { marginTop: 8 }]}>Sala, horarios y material cerrados</Text>
          <Text style={[estilos.cuerpo, { marginTop: 6 }]}>Muestra tu pase en el check-in para abrir la mentoría.</Text>
        </View>
      )}
      <Text style={[estilos.kicker, { marginTop: 28 }]}>Premios</Text>
      {propios.length === 0 ? <Text style={[estilos.cuerpo, { marginTop: 8 }]}>Todavía no hay premios de este reto.</Text> : null}
      {propios.map((premio) => (
        <View key={premio.id} style={{ borderTopWidth: 1, borderTopColor: colores.borde, paddingVertical: 12 }}>
          <Text style={estilos.encabezado}>{premio.titulo}</Text>
          <Text style={estilos.nota}>{premio.detalle}</Text>
        </View>
      ))}
    </Pantalla>
  );
}
