import type { ReactNode } from 'react';
import { ScrollView, Text, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Boton } from '@/components/Boton';
import { useDatos } from '@/datos/Almacen';
import { colores, espacio, estilos } from '@/tema';

export function Pantalla({ children }: { children: ReactNode }) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { cargandoContenido, errorContenido, reintentar } = useDatos();
  const ancha = width >= 960;
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colores.fondo }}
      contentContainerStyle={{
        paddingTop: Math.max(insets.top, 12) + 8,
        paddingBottom: ancha ? 48 : 108 + insets.bottom,
        paddingHorizontal: espacio.l,
        width: '100%',
        maxWidth: 760,
        alignSelf: 'center',
      }}
      keyboardShouldPersistTaps="handled"
    >
      {errorContenido ? <Text accessibilityRole="alert" style={[estilos.cuerpo, { color: colores.error, marginBottom: espacio.s }]}>{errorContenido}</Text> : null}
      {errorContenido && reintentar ? <Boton texto="Reintentar carga" variante="enlace" alPresionar={reintentar} /> : null}
      {cargandoContenido && !errorContenido ? <Text accessibilityLiveRegion="polite" style={estilos.nota}>Cargando datos del evento…</Text> : null}
      {children}
    </ScrollView>
  );
}
