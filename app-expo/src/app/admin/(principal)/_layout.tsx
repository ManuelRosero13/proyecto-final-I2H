import { Tabs } from 'expo-router';
import { BarraInferior, Cascaron, usePantallaAncha, type ItemNav } from '@/components/Navegacion';

const ITEMS: ItemNav[] = [
  { href: '/admin/panel', nombre: 'panel', etiqueta: 'Panel', icono: 'panel' },
  { href: '/admin/agenda', nombre: 'agenda', etiqueta: 'Agenda', icono: 'agenda' },
  { href: '/admin/premios', nombre: 'premios', etiqueta: 'Premios', icono: 'premio' },
  { href: '/admin/verificar', nombre: 'verificar', etiqueta: 'Asistencia', icono: 'verificar' },
];

export default function PestanasAdmin() {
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
        <Tabs.Screen name="panel" options={{ title: 'Panel' }} />
        <Tabs.Screen name="agenda" options={{ title: 'Agenda' }} />
        <Tabs.Screen name="premios" options={{ title: 'Premios' }} />
        <Tabs.Screen name="verificar" options={{ title: 'Asistencia' }} />
      </Tabs>
    </Cascaron>
  );
}
