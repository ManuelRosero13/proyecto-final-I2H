import { useEffect, type ReactNode } from 'react';
import { Platform, View } from 'react-native';
import { DarkTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, BigShouldersDisplay_900Black } from '@expo-google-fonts/big-shoulders-display';
import { Sora_400Regular, Sora_600SemiBold } from '@expo-google-fonts/sora';
import { DatosProvider } from '@/datos/Almacen';
import { DatosFirebase } from '@/datos/DatosFirebase';
import { firebase } from '@/datos/firebase';
import { colores } from '@/tema';

const temaNavegacion = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colores.fondo,
    card: colores.fondo,
    primary: colores.primario,
    text: colores.texto,
    border: colores.borde,
    notification: colores.acento,
  },
};

function Proveedor({ children }: { children: ReactNode }) {
  if (firebase) return <DatosFirebase conexion={firebase}>{children}</DatosFirebase>;
  return <DatosProvider>{children}</DatosProvider>;
}

export default function Root() {
  const [loaded, error] = useFonts({
    BigShouldersDisplay_900Black,
    Sora_400Regular,
    Sora_600SemiBold,
  });

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const documento = globalThis as {
      document?: {
        title: string;
        body: { style: { backgroundColor: string; margin: string; height: string } };
        documentElement: { style: { backgroundColor: string; height: string } };
        getElementById: (id: string) => { style: { backgroundColor: string; minHeight: string } } | null;
      };
    };
    const doc = documento.document;
    if (!doc) return;
    doc.title = 'Interact2Hack 2027';
    doc.body.style.backgroundColor = colores.fondo;
    doc.body.style.margin = '0';
    doc.body.style.height = '100%';
    doc.documentElement.style.backgroundColor = colores.fondo;
    doc.documentElement.style.height = '100%';
    const raiz = doc.getElementById('root');
    if (raiz) {
      raiz.style.backgroundColor = colores.fondo;
      raiz.style.minHeight = '100%';
    }
  }, [loaded]);

  if (!loaded && !error) {
    return <View style={{ flex: 1, backgroundColor: colores.fondo }} />;
  }

  return (
    <SafeAreaProvider>
      <Proveedor>
        <StatusBar style="light" />
        <ThemeProvider value={temaNavegacion}>
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colores.fondo } }} />
        </ThemeProvider>
      </Proveedor>
    </SafeAreaProvider>
  );
}
