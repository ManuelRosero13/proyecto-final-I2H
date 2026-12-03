import type { ReactNode } from 'react';
import { ScrollView, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colores, espacio } from '@/tema';

export function Pantalla({ children }: { children: ReactNode }) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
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
      {children}
    </ScrollView>
  );
}
