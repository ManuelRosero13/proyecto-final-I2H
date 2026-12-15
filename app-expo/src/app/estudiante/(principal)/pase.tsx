import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { tieneAcceso, useDatos } from '@/datos/Almacen';
import { Encabezado, iniciales } from '@/components/Encabezado';
import { Pantalla } from '@/components/Pantalla';
import { PaseQr } from '@/components/PaseQr';
import { formatoCuando } from '@/datos/tiempo';
import { noobyPase } from '@/marca';
import { colores, espacio, estilos, fuentes } from '@/tema';

export default function Pase() {
  const { sesion, retos, asistencias } = useDatos();
  const reto = retos.find((item) => item.id === sesion?.retoId);
  const acceso = tieneAcceso(asistencias, sesion?.id);
  const propia = asistencias.find((asistencia) => asistencia.estudianteId === sesion?.id);

  return (
    <Pantalla>
      <Encabezado
        etiqueta="Tu pase"
        titulo="Acceso"
        alPerfil={() => router.push('/estudiante/perfil')}
        inicialesPerfil={iniciales(sesion?.nombre ?? '')}
      />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: espacio.m, marginBottom: espacio.l }}>
        <Image source={noobyPase} style={{ width: 60, height: 64 }} contentFit="contain" accessible={false} />
        <Text style={[estilos.nota, { flex: 1 }]}>
          Muéstralo en el check-in. Al confirmar tu asistencia se abre la mentoría y el material de quien pagó.
        </Text>
      </View>
      {sesion?.codigo ? <PaseQr codigo={sesion.codigo} /> : null}
      <Text maxFontSizeMultiplier={1.3} style={[estilos.titulo, { marginTop: 20, textAlign: 'center' }]}>
        {sesion?.nombre}
      </Text>
      <Text style={{ color: acceso ? colores.acento : colores.aviso, fontFamily: fuentes.fuerte, fontSize: 13, textAlign: 'center', marginTop: 6 }}>
        {acceso ? '● Asistencia confirmada' : '● Asistencia pendiente'}
      </Text>
      <View style={{ flexDirection: 'row', gap: 16, marginTop: 20 }}>
        <View style={{ flex: 1 }}>
          <Text style={estilos.etiqueta}>Reto</Text>
          <Text style={[estilos.encabezado, { marginTop: 4 }]}>{reto?.titulo ?? 'Sin reto'}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={estilos.etiqueta}>Código</Text>
          <Text style={[estilos.encabezado, { marginTop: 4 }]}>{sesion?.codigo}</Text>
        </View>
      </View>
      <Text style={[estilos.nota, { marginTop: 16 }]}>Si no pueden escanear, dicta el código.</Text>
      {propia ? <Text style={[estilos.nota, { marginTop: 8 }]}>Confirmada {formatoCuando(propia.cuando)}.</Text> : null}
    </Pantalla>
  );
}
