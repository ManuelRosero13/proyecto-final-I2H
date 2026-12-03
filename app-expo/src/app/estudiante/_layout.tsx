import { Redirect, Stack } from 'expo-router';
import { View } from 'react-native';
import { useDatos } from '@/datos/Almacen';
import { colores } from '@/tema';

export const unstable_settings = { anchor: '(principal)' };

export default function LayoutEstudiante() {
  const { listo, sesion } = useDatos();
  if (!listo) return <View style={{ flex: 1, backgroundColor: colores.fondo }} />;
  if (!sesion) return <Redirect href="/entrar" />;
  if (sesion.rol !== 'estudiante') return <Redirect href="/admin/panel" />;

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colores.fondo } }}>
      <Stack.Screen name="(principal)" />
      <Stack.Screen name="perfil" />
      <Stack.Screen name="reto" />
      <Stack.Screen name="anuncios" />
      <Stack.Screen name="premios" />
    </Stack>
  );
}
