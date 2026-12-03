import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { colores, fuentes } from '@/tema';

type Props = {
  etiqueta: string;
  titulo?: string;
  texto?: string;
  textoAccion?: string;
  alPresionar?: () => void;
  children?: ReactNode;
};

export function TarjetaSenal({ etiqueta, titulo, texto, textoAccion, alPresionar, children }: Props) {
  const cuerpo = (
    <View style={{ backgroundColor: colores.primario, padding: 16 }}>
      <Text
        style={{
          fontFamily: fuentes.fuerte,
          fontSize: 12,
          letterSpacing: 2.4,
          textTransform: 'uppercase',
          color: colores.tinta,
        }}
      >
        {etiqueta}
      </Text>
      {titulo ? (
        <Text
          maxFontSizeMultiplier={1.3}
          style={{
            fontFamily: fuentes.titulo,
            fontSize: 28,
            lineHeight: 30,
            textTransform: 'uppercase',
            color: colores.tinta,
            marginTop: 6,
          }}
        >
          {titulo}
        </Text>
      ) : null}
      {texto ? (
        <Text style={{ fontFamily: fuentes.cuerpo, fontSize: 15, lineHeight: 22, color: colores.tinta, marginTop: 8 }}>{texto}</Text>
      ) : null}
      {children}
      {textoAccion ? (
        <Text
          style={{
            marginTop: 16,
            fontFamily: fuentes.fuerte,
            fontSize: 15,
            color: colores.tinta,
            textDecorationLine: 'underline',
          }}
        >
          {textoAccion}
        </Text>
      ) : null}
    </View>
  );

  if (!alPresionar) return cuerpo;
  return (
    <Pressable onPress={alPresionar} accessibilityRole="button" accessibilityLabel={textoAccion ?? titulo ?? etiqueta}>
      {cuerpo}
    </Pressable>
  );
}
