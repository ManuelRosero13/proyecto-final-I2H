import Svg, { Path } from 'react-native-svg';
import { View } from 'react-native';
import { colores } from '@/tema';

export type IconoNombre = 'inicio' | 'agenda' | 'retos' | 'mapa' | 'anuncios' | 'pase' | 'panel' | 'premio' | 'verificar' | 'perfil' | 'auspiciantes' | 'mentores';

const comun = {
  fill: 'none' as const,
  strokeWidth: 2.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function Icono({ nombre, color, tamano = 22 }: { nombre: IconoNombre; color: string; tamano?: number }) {
  const trazo = { ...comun, stroke: color };
  return (
    <Svg width={tamano} height={tamano} viewBox="0 0 24 24">
      {nombre === 'inicio' && <Path {...trazo} d="M4 11 L12 4 L20 11 V20 H4 Z M10 20 V14 H14 V20" />}
      {nombre === 'agenda' && <Path {...trazo} d="M5 5 H19 V20 H5 Z M5 10 H19 M9 3 V7 M15 3 V7" />}
      {nombre === 'retos' && <Path {...trazo} d="M8 7 L3 12 L8 17 M16 7 L21 12 L16 17" />}
      {nombre === 'mapa' && <Path {...trazo} d="M12 21 C12 21 5 14.5 5 9.5 A7 7 0 0 1 19 9.5 C19 14.5 12 21 12 21 Z M12 8.2 A1.8 1.8 0 1 0 12 11.8 A1.8 1.8 0 1 0 12 8.2" />}
      {nombre === 'pase' && <Path {...trazo} d="M4 4 H10 V10 H4 Z M14 4 H20 V10 H14 Z M4 14 H10 V20 H4 Z M14 14 H17 V17 H14 Z M18 18 H20 V20 H18 Z" />}
      {nombre === 'anuncios' && <Path {...trazo} d="M6 17 V10 A6 6 0 0 1 18 10 V17 L20 19 H4 Z M10 22 H14" />}
      {nombre === 'panel' && <Path {...trazo} d="M4 4 H10 V10 H4 Z M14 4 H20 V10 H14 Z M4 14 H10 V20 H4 Z M14 14 H20 V20 H14 Z" />}
      {nombre === 'premio' && <Path {...trazo} d="M8 4 H16 V10 A4 4 0 0 1 8 10 Z M10 14 H14 V17 H10 Z M7 20 H17 M9 4 H6 V8 H9 M15 4 H18 V8 H15" />}
      {nombre === 'verificar' && <Path {...trazo} d="M4 5 H20 V19 H4 Z M8 12 L11 15 L16 9" />}
      {nombre === 'perfil' && <Path {...trazo} d="M15.5 7.5 A3.5 3.5 0 1 1 8.5 7.5 A3.5 3.5 0 1 1 15.5 7.5 M5 20 V18 A7 5 0 0 1 19 18 V20" />}
      {nombre === 'auspiciantes' && <Path {...trazo} d="M4 9 H20 V20 H4 Z M9 9 V6 H15 V9 M4 13 H20 M11 13 V15 H13 V13" />}
      {nombre === 'mentores' && <Path {...trazo} d="M4 5 H20 V16 H10 L5 20 V16 H4 Z M8 9 H16 M8 12 H13" />}
    </Svg>
  );
}

export function IconoTab({ nombre, color, activo }: { nombre: IconoNombre; color: string; activo: boolean }) {
  return (
    <View style={{ width: 32, alignItems: 'center' }}>
      <View
        style={{
          width: 6,
          height: 6,
          borderRadius: 3,
          marginBottom: 3,
          backgroundColor: activo ? colores.acento : 'transparent',
        }}
      />
      <Icono nombre={nombre} color={color} tamano={20} />
    </View>
  );
}
