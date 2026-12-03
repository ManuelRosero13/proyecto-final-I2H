import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { useDatos } from '@/datos/Almacen';
import { Boton } from '@/components/Boton';
import { Encabezado } from '@/components/Encabezado';
import { Pantalla } from '@/components/Pantalla';
import { edificioPorId } from '@/datos/campus';
import { colores, estilos } from '@/tema';

export default function PerfilEstudiante() {
  const { sesion, retos, salir, desactivar } = useDatos();
  const reto = retos.find((item) => item.id === sesion?.retoId);
  const edificio = reto ? edificioPorId(reto.edificioId) : null;

  return (
    <Pantalla>
      <Encabezado etiqueta="Perfil" titulo={sesion?.nombre ?? 'Perfil'} alVolver={() => router.back()} />
      <Fila etiqueta="Correo" valor={sesion?.correo ?? ''} />
      <Fila etiqueta="Teléfono" valor={sesion?.telefono ?? ''} />
      <Fila etiqueta="Reto" valor={reto?.titulo ?? 'Sin asignar'} />
      <Fila etiqueta="Pase" valor={sesion?.codigo ?? ''} />
      {edificio ? <Fila etiqueta="Sala de mentoría" valor={`${edificio.nombre} · ${reto?.sala}`} /> : null}
      <Text style={[estilos.nota, { marginTop: 8, marginBottom: 24 }]}>
        Si el reto no es el tuyo, pídele a la organización que lo cambie. Tu correo no lo ven los demás estudiantes.
      </Text>
      <Boton texto="Cerrar sesión" variante="enlace" alPresionar={salir} />
      <View style={{ height: 20 }} />
      <Boton texto="Desactivar cuenta" variante="secundario" alPresionar={desactivar} />
      <Text style={[estilos.nota, { marginTop: 8 }]}>Si la desactivas, tus datos se conservan. Regístrate otra vez con el mismo correo para volver.</Text>
    </Pantalla>
  );
}

function Fila({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <View style={{ borderTopWidth: 1, borderTopColor: colores.borde, paddingVertical: 12 }}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <Text style={[estilos.cuerpo, { marginTop: 4 }]}>{valor}</Text>
    </View>
  );
}
