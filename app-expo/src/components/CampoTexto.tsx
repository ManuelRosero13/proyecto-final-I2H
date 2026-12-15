import { Platform, Text, TextInput, View } from 'react-native';
import { colores, fuentes } from '@/tema';

type Props = {
  etiqueta: string;
  valor: string;
  alCambiar: (valor: string) => void;
  error?: string;
  ayuda?: string;
  seguro?: boolean;
  maximo?: number;
  multilinea?: boolean;
  bloqueado?: boolean;
  teclado?: 'default' | 'email-address' | 'phone-pad';
  capitalizacion?: 'none' | 'words' | 'sentences' | 'characters';
};

export function CampoTexto({
  etiqueta,
  valor,
  alCambiar,
  error,
  ayuda,
  seguro,
  maximo,
  multilinea,
  bloqueado,
  teclado = 'default',
  capitalizacion = 'sentences',
}: Props) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text
        style={{
          fontFamily: fuentes.fuerte,
          fontSize: 12,
          letterSpacing: 1.6,
          textTransform: 'uppercase',
          color: colores.textoSuave,
          marginBottom: 8,
        }}
      >
        {etiqueta}
      </Text>
      <TextInput
        value={valor}
        onChangeText={alCambiar}
        secureTextEntry={seguro}
        maxLength={maximo}
        multiline={multilinea}
        editable={!bloqueado}
        keyboardType={teclado}
        autoCapitalize={capitalizacion}
        autoCorrect={false}
        placeholderTextColor={colores.textoSuave}
        accessibilityLabel={etiqueta}
        style={[
          {
            minHeight: multilinea ? 96 : 48,
            borderWidth: 2,
            borderColor: error ? colores.error : colores.bordeControl,
            backgroundColor: colores.superficie,
            color: colores.texto,
            fontFamily: fuentes.cuerpo,
            fontSize: 15,
            paddingHorizontal: 12,
          },
          Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : null,
        ]}
      />
      {error ? (
        <Text style={{ color: colores.error, fontFamily: fuentes.cuerpo, fontSize: 13, marginTop: 6 }} accessibilityRole="alert">
          ✕ {error}
        </Text>
      ) : ayuda ? (
        <Text style={{ color: colores.textoSuave, fontFamily: fuentes.cuerpo, fontSize: 13, marginTop: 6 }}>{ayuda}</Text>
      ) : null}
    </View>
  );
}
