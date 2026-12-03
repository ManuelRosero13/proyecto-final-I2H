import { Pressable, Text, View } from 'react-native';
import { colores, fuentes } from '@/tema';

type Props = {
  texto: string;
  activo?: boolean;
  marca?: 'lima' | 'morado';
  tono?: 'oscuro' | 'claro';
  alPresionar?: () => void;
};

export function Chip({ texto, activo, marca = 'morado', tono = 'oscuro', alPresionar }: Props) {
  const claro = tono === 'claro';
  const borde = activo && marca === 'morado' ? colores.primario : claro ? colores.tinta : colores.borde;
  const contenido = (
    <View
      style={{
        borderWidth: 2,
        borderColor: borde,
        paddingHorizontal: 10,
        paddingVertical: 6,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        minHeight: 36,
      }}
    >
      {activo && marca === 'lima' ? (
        <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: colores.acento }} />
      ) : null}
      <Text
        style={{
          fontFamily: fuentes.fuerte,
          fontSize: 12,
          color: claro ? colores.tinta : colores.texto,
        }}
      >
        {texto}
      </Text>
    </View>
  );
  if (!alPresionar) return contenido;
  return (
    <Pressable onPress={alPresionar} accessibilityRole="button" accessibilityState={{ selected: activo }} accessibilityLabel={texto}>
      {contenido}
    </Pressable>
  );
}

export function FilaChips({
  opciones,
  valor,
  alElegir,
  marca = 'morado',
}: {
  opciones: { id: string; texto: string }[];
  valor: string;
  alElegir: (id: string) => void;
  marca?: 'lima' | 'morado';
}) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {opciones.map((opcion) => (
        <Chip
          key={opcion.id}
          texto={opcion.texto}
          activo={opcion.id === valor}
          marca={marca}
          alPresionar={() => alElegir(opcion.id)}
        />
      ))}
    </View>
  );
}
