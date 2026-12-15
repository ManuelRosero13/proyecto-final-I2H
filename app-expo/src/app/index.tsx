import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Image } from 'expo-image';
import { Redirect } from 'expo-router';
import { useDatos } from '@/datos/Almacen';
import { logo, nooby } from '@/marca';
import { colores } from '@/tema';

export default function InicioApp() {
  const { listo, sesion } = useDatos();
  const [mostrar, setMostrar] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => setMostrar(false), 1100);
    return () => clearTimeout(id);
  }, []);

  if (!listo || mostrar) {
    return (
      <View style={{ flex: 1, backgroundColor: colores.fondo, alignItems: 'center', justifyContent: 'center', gap: 28 }}>
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            width: 280,
            height: 280,
            borderRadius: 140,
            backgroundColor: 'rgba(91,43,181,0.35)',
          }}
        />
        <Image source={logo} style={{ width: 240, height: 88, mixBlendMode: 'screen' }} contentFit="contain" accessibilityLabel="Interact2Hack" />
        <Image source={nooby} style={{ width: 180, height: 130 }} contentFit="contain" accessibilityLabel="Nooby" />
      </View>
    );
  }

  if (!sesion) return <Redirect href="/entrar" />;
  if (sesion.rol === 'admin') return <Redirect href="/admin/panel" />;
  return <Redirect href="/estudiante/agenda" />;
}
