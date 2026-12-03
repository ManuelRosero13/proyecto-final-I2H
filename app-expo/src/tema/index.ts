import { StyleSheet } from 'react-native';

export const colores = {
  fondo: '#050307',
  superficie: '#0B0612',
  texto: '#FFFFFF',
  textoSuave: '#A5A4A6',
  primario: '#A46CFB',
  tinta: '#0B0612',
  primarioProfundo: '#5B2BB5',
  acento: '#5CF000',
  borde: 'rgba(255,255,255,0.14)',
  bordeControl: 'rgba(255,255,255,0.50)',
  error: '#FF6B6B',
  aviso: '#FFC857',
} as const;

export const espacio = {
  xs: 4,
  s: 8,
  m: 12,
  l: 16,
  xl: 24,
  xxl: 32,
  grande: 48,
} as const;

export const fuentes = {
  titulo: 'BigShouldersDisplay_900Black',
  cuerpo: 'Sora_400Regular',
  fuerte: 'Sora_600SemiBold',
} as const;

export const toque = { minimo: 48 } as const;

export const estilos = StyleSheet.create({
  kicker: {
    fontFamily: fuentes.fuerte,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 2.4,
    textTransform: 'uppercase',
    color: colores.primario,
  },
  titulo: {
    fontFamily: fuentes.titulo,
    fontSize: 28,
    lineHeight: 30,
    letterSpacing: -0.4,
    textTransform: 'uppercase',
    color: colores.texto,
  },
  tituloGrande: {
    fontFamily: fuentes.titulo,
    fontSize: 40,
    lineHeight: 42,
    letterSpacing: -0.6,
    textTransform: 'uppercase',
    color: colores.texto,
  },
  hora: {
    fontFamily: fuentes.titulo,
    fontSize: 24,
    lineHeight: 26,
    color: colores.texto,
    minWidth: 72,
  },
  encabezado: {
    fontFamily: fuentes.fuerte,
    fontSize: 17,
    lineHeight: 22,
    color: colores.texto,
  },
  cuerpo: {
    fontFamily: fuentes.cuerpo,
    fontSize: 15,
    lineHeight: 22,
    color: colores.texto,
  },
  nota: {
    fontFamily: fuentes.cuerpo,
    fontSize: 13,
    lineHeight: 20,
    color: colores.textoSuave,
  },
  etiqueta: {
    fontFamily: fuentes.fuerte,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: colores.textoSuave,
  },
});
