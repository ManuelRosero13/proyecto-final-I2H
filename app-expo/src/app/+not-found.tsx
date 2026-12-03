import { Text } from 'react-native';
import { router } from 'expo-router';
import { Boton } from '@/components/Boton';
import { Pantalla } from '@/components/Pantalla';
import { estilos } from '@/tema';

export default function NoEncontrada() {
  return (
    <Pantalla>
      <Text style={estilos.kicker}>404</Text>
      <Text accessibilityRole="header" style={[estilos.titulo, { marginTop: 4, marginBottom: 12 }]}>
        Esa pantalla no existe
      </Text>
      <Text style={[estilos.cuerpo, { marginBottom: 20 }]}>Vuelve al inicio.</Text>
      <Boton texto="Ir al inicio" alPresionar={() => router.replace('/')} />
    </Pantalla>
  );
}
