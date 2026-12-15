import { Encabezado } from '@/components/Encabezado';
import { EstadoPantalla } from '@/components/EstadoPantalla';
import { Pantalla } from '@/components/Pantalla';

export default function Auspiciantes() {
  return (
    <Pantalla>
      <Encabezado etiqueta="Evento" titulo="Auspiciantes" />
      <EstadoPantalla tipo="vacio" mensaje="Todavía no hay fichas de auspiciantes. Aquí podrás conocer a las marcas que apoyan el hackatón." />
    </Pantalla>
  );
}
