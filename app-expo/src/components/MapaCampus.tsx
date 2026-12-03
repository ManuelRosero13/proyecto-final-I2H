import { useWindowDimensions, View } from 'react-native';
import Svg, { Polyline, Rect, Text as SvgText } from 'react-native-svg';
import { edificios } from '@/datos/campus';
import { colores } from '@/tema';

export function MapaCampus({ elegido, alElegir }: { elegido: string; alElegir: (id: string) => void }) {
  const { width } = useWindowDimensions();
  const ancho = Math.min(Math.max(width - 32, 280), 520);
  const alto = ancho * (500 / 360);
  const edificio = edificios.find((item) => item.id === elegido);
  const camino = edificio?.camino.map((punto) => `${punto.x},${punto.y}`).join(' ') ?? '';

  return (
    <View accessibilityLabel="Plano del campus. El borde lima marca el edificio elegido.">
      <Svg width={ancho} height={alto} viewBox="0 0 360 500">
        <Polyline points="180,460 180,40" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth={10} strokeLinecap="round" />
        {camino ? <Polyline points={camino} fill="none" stroke={colores.acento} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /> : null}
        {edificios.map((item) => {
          const activo = item.id === elegido;
          return (
            <Rect
              key={item.id}
              x={item.x}
              y={item.y}
              width={item.w}
              height={item.h}
              fill={colores.superficie}
              stroke={activo ? colores.acento : 'rgba(255,255,255,0.35)'}
              strokeWidth={activo ? 3 : 1.5}
              onPress={() => alElegir(item.id)}
            />
          );
        })}
        {edificios.map((item) => (
          <SvgText key={`${item.id}-n`} x={item.x + 8} y={item.y + 18} fill="#FFFFFF" fontSize={12}>
            {item.numero}
          </SvgText>
        ))}
      </Svg>
    </View>
  );
}
