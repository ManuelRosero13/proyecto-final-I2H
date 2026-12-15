import { Tabs } from 'expo-router';
import { BarraInferior, Cascaron, usePantallaAncha, type ItemNav } from '@/components/Navegacion';

const ITEMS: ItemNav[] = [
  { href: '/estudiante/agenda', nombre: 'agenda', etiqueta: 'Agenda', icono: 'agenda' },
  { href: '/estudiante/reto', nombre: 'reto', etiqueta: 'Retos', icono: 'retos' },
  { href: '/estudiante/mapa', nombre: 'mapa', etiqueta: 'Mapa', icono: 'mapa' },
  { href: '/estudiante/anuncios', nombre: 'anuncios', etiqueta: 'Anuncios', icono: 'anuncios' },
  { href: '/estudiante/pase', nombre: 'pase', etiqueta: 'Pase', icono: 'pase' },
  { href: '/estudiante/perfil', nombre: 'perfil', etiqueta: 'Perfil', icono: 'perfil' },
  { href: '/estudiante/auspiciantes', nombre: 'auspiciantes', etiqueta: 'Auspiciantes', icono: 'auspiciantes' },
  { href: '/estudiante/mentores', nombre: 'mentores', etiqueta: 'Mentores', icono: 'mentores' },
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
        <Tabs.Screen name="agenda" options={{ title: 'Agenda' }} />
        <Tabs.Screen name="reto" options={{ title: 'Retos' }} />
        <Tabs.Screen name="mapa" options={{ title: 'Mapa' }} />
        <Tabs.Screen name="anuncios" options={{ title: 'Anuncios' }} />
        <Tabs.Screen name="pase" options={{ title: 'Pase' }} />
        <Tabs.Screen name="perfil" options={{ title: 'Perfil' }} />
        <Tabs.Screen name="auspiciantes" options={{ title: 'Auspiciantes' }} />
        <Tabs.Screen name="mentores" options={{ title: 'Mentores' }} />
      </Tabs>
    </Cascaron>
  );
}
