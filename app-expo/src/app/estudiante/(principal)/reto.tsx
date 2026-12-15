import { Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { tieneAcceso, useDatos } from '@/datos/Almacen';
import { Boton } from '@/components/Boton';
import { Chip } from '@/components/Chip';
import { Encabezado, iniciales } from '@/components/Encabezado';
import { EstadoPantalla } from '@/components/EstadoPantalla';
import { Pantalla } from '@/components/Pantalla';
import { edificioPorId } from '@/datos/campus';
import { paraReto } from '@/datos/tiempo';
import { noobyReto } from '@/marca';
import { colores, espacio, estilos } from '@/tema';

export default function RetoEstudiante() {
  const { sesion, retos, premios, asistencias } = useDatos();
  const acceso = tieneAcceso(asistencias, sesion?.id);
  const reto = retos.find((item) => item.id === sesion?.retoId);
  const edificio = reto ? edificioPorId(reto.edificioId) : null;
  const propios = paraReto(premios, sesion?.retoId);

  if (!reto) {
    return (
      <Pantalla>
        <Encabezado etiqueta="Tu reto" titulo="Retos" alPerfil={() => router.push('/estudiante/perfil')} inicialesPerfil={iniciales(sesion?.nombre ?? '')} />
        <EstadoPantalla tipo="vacio" esperaContenido mensaje="Aún no aparece tu reto. Pídele a la organización que revise tu asignación." />
      </Pantalla>
    );
  }

  return (
    <Pantalla>
      <Encabezado etiqueta={`Reto ${reto.numero}`} titulo={reto.titulo} alPerfil={() => router.push('/estudiante/perfil')} inicialesPerfil={iniciales(sesion?.nombre ?? '')} />
      <View style={{ backgroundColor: colores.superficie, borderColor: colores.borde, borderWidth: 1, padding: espacio.l }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: espacio.m }}>
          <Image source={noobyReto} style={{ width: 60, height: 64 }} contentFit="contain" accessible={false} />
          <Text style={[estilos.cuerpo, { flex: 1 }]}>{acceso ? reto.queHacer : reto.resumen}</Text>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: espacio.s, marginTop: espacio.m }}>
          {reto.categorias.map((categoria) => (
            <Chip key={categoria} texto={categoria} />
          ))}
        </View>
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
      <View style={{ backgroundColor: colores.superficie, borderColor: colores.borde, borderWidth: 1, padding: espacio.l, marginTop: espacio.l, gap: espacio.m }}>
        <Text accessibilityRole="header" style={estilos.kicker}>Premios</Text>
        {propios.length === 0 ? <Text style={estilos.cuerpo}>Todavía no hay premios de este reto.</Text> : null}
        {propios.map((premio) => (
          <View key={premio.id} style={{ borderTopWidth: 1, borderTopColor: colores.borde, paddingTop: espacio.m }}>
            <Text style={estilos.encabezado}>{premio.titulo}</Text>
            <Text style={estilos.nota}>{premio.detalle}</Text>
          </View>
        ))}
      </View>
    </Pantalla>
  );
}
