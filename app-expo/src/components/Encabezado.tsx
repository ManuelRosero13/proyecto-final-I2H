import { Pressable, Text, View } from 'react-native';
import { colores, estilos, fuentes } from '@/tema';

export function iniciales(nombre: string) {
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase() ?? '')
    .join('');
}

type Props = {
  etiqueta: string;
  titulo: string;
  alPerfil?: () => void;
  alVolver?: () => void;
  inicialesPerfil?: string;
};

export function Encabezado({ etiqueta, titulo, alPerfil, alVolver, inicialesPerfil }: Props) {
  return (
    <View style={{ marginBottom: 20 }}>
      {alVolver ? (
        <Pressable
          onPress={alVolver}
          accessibilityRole="button"
          accessibilityLabel="Volver"
          style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}
        >
          <Text style={{ color: colores.primario, fontFamily: fuentes.fuerte, fontSize: 15 }}>← Volver</Text>
        </Pressable>
      ) : null}
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Text style={estilos.kicker}>{etiqueta}</Text>
          <Text accessibilityRole="header" maxFontSizeMultiplier={1.3} style={[estilos.titulo, { marginTop: 4 }]}>
            {titulo}
          </Text>
        </View>
        {alPerfil && inicialesPerfil ? (
          <Pressable
            onPress={alPerfil}
            accessibilityRole="button"
            accessibilityLabel="Abrir perfil"
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: colores.primarioProfundo,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: colores.texto, fontFamily: fuentes.fuerte, fontSize: 15 }}>{inicialesPerfil}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
