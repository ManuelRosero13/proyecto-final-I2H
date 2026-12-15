import { Encabezado } from '@/components/Encabezado';
import { EstadoPantalla } from '@/components/EstadoPantalla';
import { Pantalla } from '@/components/Pantalla';

export default function Mentores() {
  return (
    <Pantalla>
      <Encabezado etiqueta="Evento" titulo="Mentores" />
      <EstadoPantalla tipo="vacio" mensaje="Todavía no hay fichas de mentores. Cuando estén listas, aquí podrás ver dónde encontrarlos." />
    </Pantalla>
  );
}
