import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { nooby } from '@/marca';
import { Boton } from '@/components/Boton';
import { useDatos } from '@/datos/Almacen';
import { colores, estilos } from '@/tema';

export function EstadoPantalla({
  tipo,
  mensaje,
  accion,
  textoAccion,
  esperaContenido = false,
}: {
  tipo: 'vacio' | 'error';
  mensaje: string;
  accion?: () => void;
  textoAccion?: string;
  esperaContenido?: boolean;
}) {
  const { cargandoContenido, errorContenido } = useDatos();
  if (tipo === 'vacio' && esperaContenido && (cargandoContenido || errorContenido)) return null;

  return (
    <View style={{ alignItems: 'flex-start', paddingVertical: 24 }}>
      {tipo === 'vacio' ? (
        <Image source={nooby} style={{ width: 160, height: 120 }} contentFit="contain" accessibilityLabel="Nooby, la mascota del hackatón" />
      ) : (
        <Text style={{ color: colores.error, fontFamily: estilos.titulo.fontFamily, fontSize: 40 }}>✕</Text>
      )}
      <Text style={[estilos.cuerpo, { marginTop: 12, maxWidth: 420 }]}>{mensaje}</Text>
      {accion && textoAccion ? (
        <View style={{ marginTop: 16, alignSelf: 'stretch' }}>
          <Boton texto={textoAccion} alPresionar={accion} />
        </View>
      ) : null}
    </View>
  );
}

export function FilaEnlace({ titulo, detalle, alPresionar }: { titulo: string; detalle: string; alPresionar: () => void }) {
  return (
    <Pressable
      onPress={alPresionar}
      accessibilityRole="button"
      accessibilityLabel={titulo}
      style={{ minHeight: 64, justifyContent: 'center', borderTopWidth: 1, borderTopColor: colores.borde, paddingVertical: 12 }}
    >
      <Text style={estilos.encabezado}>{titulo}</Text>
      <Text style={estilos.nota}>{detalle}</Text>
    </Pressable>
  );
}
