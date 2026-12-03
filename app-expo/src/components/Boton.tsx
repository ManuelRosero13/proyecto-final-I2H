import { Pressable, Text, ActivityIndicator } from 'react-native';
import { colores, fuentes, toque } from '@/tema';

type Props = {
  texto: string;
  alPresionar: () => void;
  variante?: 'primario' | 'secundario' | 'enlace';
  deshabilitado?: boolean;
  cargando?: boolean;
};

export function Boton({ texto, alPresionar, variante = 'primario', deshabilitado, cargando }: Props) {
  const apagado = deshabilitado || cargando;
  if (variante === 'enlace') {
    return (
      <Pressable
        onPress={alPresionar}
        disabled={apagado}
        accessibilityRole="button"
        accessibilityLabel={texto}
        style={{ minHeight: toque.minimo, justifyContent: 'center', alignSelf: 'flex-start', opacity: apagado ? 0.5 : 1 }}
      >
        <Text
          style={{
            fontFamily: fuentes.titulo,
            fontSize: 24,
            lineHeight: 26,
            color: colores.texto,
            textTransform: 'uppercase',
            borderBottomWidth: 4,
            borderBottomColor: colores.acento,
          }}
        >
          {texto}
        </Text>
      </Pressable>
    );
  }

  const primario = variante === 'primario';
  return (
    <Pressable
      onPress={alPresionar}
      disabled={apagado}
      accessibilityRole="button"
      accessibilityState={{ disabled: apagado, busy: cargando }}
      accessibilityLabel={texto}
      style={({ pressed }) => ({
        minHeight: toque.minimo,
        paddingHorizontal: 16,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: primario ? (pressed ? colores.acento : colores.primario) : 'transparent',
        borderWidth: primario ? 0 : 2,
        borderColor: colores.primario,
        opacity: apagado ? 0.5 : 1,
      })}
    >
      {cargando ? (
        <ActivityIndicator color={primario ? colores.tinta : colores.primario} />
      ) : (
        <Text
          style={{
            fontFamily: fuentes.fuerte,
            fontSize: 15,
            color: primario ? colores.tinta : colores.primario,
          }}
        >
          {texto}
        </Text>
      )}
    </Pressable>
  );
}
