import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { useDatos } from '@/datos/Almacen';
import { Boton } from '@/components/Boton';
import { Encabezado } from '@/components/Encabezado';
import { Pantalla } from '@/components/Pantalla';
import { colores, estilos } from '@/tema';

export default function PerfilAdmin() {
  const { sesion, salir, restablecer } = useDatos();

  return (
    <Pantalla>
      <Encabezado etiqueta="Admin" titulo={sesion?.nombre ?? 'Cuenta'} alVolver={() => router.back()} />
      <View style={{ borderTopWidth: 1, borderTopColor: colores.borde, paddingVertical: 12 }}>
        <Text style={estilos.etiqueta}>Correo</Text>
        <Text style={[estilos.cuerpo, { marginTop: 4 }]}>{sesion?.correo}</Text>
      </View>
      <Text style={[estilos.nota, { marginVertical: 16 }]}>Los cambios de agenda, premios y retos se guardan en este navegador.</Text>
      <Boton texto="Cerrar sesión" variante="enlace" alPresionar={salir} />
      <View style={{ height: 24 }} />
      <Boton
        texto="Restablecer datos de prueba"
        variante="secundario"
        alPresionar={() => {
          restablecer();
        }}
      />
    </Pantalla>
  );
}
