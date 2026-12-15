import type { ReactNode } from 'react';
import { Image } from 'expo-image';
import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, usePathname, type Href } from 'expo-router';
import { logo } from '@/marca';
import { Icono, IconoTab, type IconoNombre } from '@/components/Icono';
import { colores, fuentes } from '@/tema';

export type ItemNav = { href: Href; nombre: string; etiqueta: string; icono: IconoNombre };

type EstadoTabs = { index: number; routes: { name: string; key: string }[] };

export function BarraInferior({
  state,
  emitter,
  navigateToTab,
  items,
}: {
  state: EstadoTabs;
  emitter: {
    emit: (evento: { type: 'tabPress'; target?: string; canPreventDefault: true }) => { defaultPrevented: boolean };
  };
  navigateToTab: (routeKey: string) => void;
  items: ItemNav[];
}) {
  const insets = useSafeAreaInsets();
  const dosFilas = items.length === 8;
  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: dosFilas ? 'wrap' : 'nowrap',
        backgroundColor: colores.superficie,
        borderTopWidth: 1,
        borderTopColor: colores.borde,
        paddingTop: 6,
        paddingBottom: Math.max(insets.bottom, 8),
      }}
    >
      {items.map((item) => {
        const indice = state.routes.findIndex((ruta) => ruta.name === item.nombre);
        const activo = state.index === indice;
        return (
          <Pressable
            key={item.nombre}
            accessibilityRole="button"
            accessibilityState={{ selected: activo }}
            accessibilityLabel={item.etiqueta}
            onPress={() => {
              const ruta = state.routes[indice];
              if (!ruta) return;
              const evento = emitter.emit({ type: 'tabPress', target: ruta.key, canPreventDefault: true });
              if (!activo && !evento.defaultPrevented) navigateToTab(ruta.key);
            }}
            style={{ flexBasis: dosFilas ? '25%' : 0, flexGrow: dosFilas ? 0 : 1, minHeight: 48, alignItems: 'center', justifyContent: 'center' }}
          >
            <IconoTab nombre={item.icono} color={activo ? colores.texto : colores.textoSuave} activo={activo} />
            <Text style={{ color: activo ? colores.texto : colores.textoSuave, fontFamily: fuentes.fuerte, fontSize: 11, marginTop: 2 }}>
              {item.etiqueta}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function usePantallaAncha() {
  return useWindowDimensions().width >= 960;
}

export function BarraLateral({ items }: { items: ItemNav[] }) {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        width: 240,
        borderRightWidth: 1,
        borderRightColor: colores.borde,
        backgroundColor: colores.superficie,
        paddingTop: insets.top + 16,
        paddingHorizontal: 16,
        paddingBottom: 24,
      }}
    >
      <Image source={logo} style={{ width: 180, height: 64, mixBlendMode: 'screen' }} contentFit="contain" accessibilityLabel="Interact2Hack" />
      <View style={{ marginTop: 28, gap: 4 }}>
        {items.map((item) => {
          const activo = pathname === item.href;
          return (
            <Pressable
              key={item.nombre}
              onPress={() => router.navigate(item.href)}
              accessibilityRole="button"
              accessibilityState={{ selected: activo }}
              accessibilityLabel={item.etiqueta}
              style={{ minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 4 }}
            >
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: activo ? colores.acento : 'transparent' }} />
              <Icono nombre={item.icono} color={activo ? colores.texto : colores.textoSuave} />
              <Text style={{ color: activo ? colores.texto : colores.textoSuave, fontFamily: fuentes.fuerte, fontSize: 15 }}>{item.etiqueta}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export function Cascaron({ ancha, items, children }: { ancha: boolean; items: ItemNav[]; children: ReactNode }) {
  return (
    <View style={{ flex: 1, flexDirection: ancha ? 'row' : 'column', backgroundColor: colores.fondo }}>
      {ancha ? <BarraLateral items={items} /> : null}
      <View style={{ flex: 1 }}>{children}</View>
    </View>
  );
}
