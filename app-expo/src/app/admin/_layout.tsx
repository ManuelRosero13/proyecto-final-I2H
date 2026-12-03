import { Redirect, Stack } from 'expo-router';
import { View } from 'react-native';
import { useDatos } from '@/datos/Almacen';
import { colores } from '@/tema';

export const unstable_settings = { anchor: '(principal)' };

export default function LayoutAdmin() {
  const { listo, sesion } = useDatos();
  if (!listo) return <View style={{ flex: 1, backgroundColor: colores.fondo }} />;
  if (!sesion) return <Redirect href="/entrar" />;
  if (sesion.rol !== 'admin') return <Redirect href="/estudiante/inicio" />;

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colores.fondo } }}>
      <Stack.Screen name="(principal)" />
      <Stack.Screen name="anuncios" />
      <Stack.Screen name="retos" />
      <Stack.Screen name="perfil" />
    </Stack>
  );
}
