import { Tabs } from 'expo-router';
import { BarraInferior, Cascaron, usePantallaAncha, type ItemNav } from '@/components/Navegacion';

const ITEMS: ItemNav[] = [
  { href: '/estudiante/inicio', nombre: 'inicio', etiqueta: 'Inicio', icono: 'inicio' },
  { href: '/estudiante/agenda', nombre: 'agenda', etiqueta: 'Agenda', icono: 'agenda' },
  { href: '/estudiante/mapa', nombre: 'mapa', etiqueta: 'Mapa', icono: 'mapa' },
  { href: '/estudiante/pase', nombre: 'pase', etiqueta: 'Pase', icono: 'pase' },
];

export default function PestanasEstudiante() {
  const ancha = usePantallaAncha();
  return (
    <Cascaron ancha={ancha} items={ITEMS}>
      <Tabs
        tabBar={(props) =>
          ancha ? null : (
            <BarraInferior state={props.state} emitter={props.emitter} navigateToTab={props.navigateToTab} items={ITEMS} />
          )
        }
        screenOptions={{ headerShown: false }}
      >
        <Tabs.Screen name="inicio" options={{ title: 'Inicio' }} />
        <Tabs.Screen name="agenda" options={{ title: 'Agenda' }} />
        <Tabs.Screen name="mapa" options={{ title: 'Mapa' }} />
        <Tabs.Screen name="pase" options={{ title: 'Pase' }} />
      </Tabs>
    </Cascaron>
  );
}
