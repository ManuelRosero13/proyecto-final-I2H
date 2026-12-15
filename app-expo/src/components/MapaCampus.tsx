import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';
import { edificios } from '@/datos/campus';
import { colores, espacio, estilos, fuentes } from '@/tema';

const fotoCampus = require('../../assets/mapa-campus.png');
const anchoFoto = 901;
const altoFoto = 1170;
const pines = [
  { id: 'hall', x: 220, y: 214 },
  { id: 'darwin', x: 495, y: 339 },
  { id: 'galileo', x: 455, y: 428 },
  { id: 'coliseo', x: 578, y: 816 },
] as const;
const lugares = edificios.flatMap((lugar) => {
  const pin = pines.find((item) => item.id === lugar.id);
  return pin ? [{ ...pin, lugar }] : [];
});

export function MapaCampus({ elegido, alElegir }: { elegido: string; alElegir: (id: string) => void }) {
  const tienePin = lugares.some((pin) => pin.id === elegido);

  return (
    <View style={{ width: '100%', maxWidth: 520, alignSelf: 'center' }}>
      <View style={{ width: '100%', aspectRatio: anchoFoto / altoFoto, backgroundColor: colores.superficie }}>
        <Image source={fotoCampus} style={{ width: '100%', height: '100%' }} contentFit="contain" accessibilityLabel="Mapa del campus Cumbayá" />
        {lugares.map(({ id, x, y, lugar }) => {
          const activo = elegido === id;
          return (
            <Pressable
              key={id}
              onPress={() => alElegir(id)}
              accessibilityRole="button"
              accessibilityLabel={`Pin: ${lugar.nombre}`}
              accessibilityState={{ selected: activo }}
              style={({ pressed }) => ({
                position: 'absolute',
                left: `${x / anchoFoto * 100}%`,
                top: `${y / altoFoto * 100}%`,
                width: 44,
                height: 44,
                marginLeft: -22,
                marginTop: -22,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: pressed ? 0.75 : 1,
              })}
            >
              <View style={{
                width: 30,
                height: 30,
                borderRadius: 15,
                borderWidth: 2,
                borderColor: activo ? colores.texto : colores.primario,
                backgroundColor: activo ? colores.acento : colores.tinta,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Text style={{ color: activo ? colores.tinta : colores.texto, fontFamily: fuentes.fuerte, fontSize: 12 }}>
                  {lugar.numero}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
      {!tienePin ? <Text style={[estilos.nota, { marginTop: espacio.s }]}>Este lugar no tiene pin en la foto. Consulta las indicaciones de abajo.</Text> : null}
    </View>
  );
}
