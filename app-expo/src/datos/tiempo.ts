import { useEffect, useState } from 'react';
import type { Actividad, Dia, EstadoActividad } from '@/tipos';

const FECHA: Record<Dia, string> = {
  vie: '2027-02-19',
  sab: '2027-02-20',
  dom: '2027-02-21',
};

const ORDEN: Record<Dia, number> = { vie: 0, sab: 1, dom: 2 };

export const INICIO_EVENTO = new Date('2027-02-19T09:00:00-05:00');

export const DIAS: { id: Dia; texto: string }[] = [
  { id: 'vie', texto: 'Vie 19' },
  { id: 'sab', texto: 'Sáb 20' },
  { id: 'dom', texto: 'Dom 21' },
];

export function instante(dia: Dia, hora: string) {
  return new Date(`${FECHA[dia]}T${hora}:00-05:00`);
}

export function horaValida(valor: string) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(valor);
}

export function estadoDe(actividad: Actividad, ahora: Date): EstadoActividad {
  const inicio = instante(actividad.dia, actividad.hora);
  const fin = instante(actividad.dia, actividad.fin);
  if (Number.isNaN(inicio.getTime()) || Number.isNaN(fin.getTime())) return 'proxima';
  if (ahora >= inicio && ahora < fin) return 'ahora';
  if (ahora >= fin) return 'pasada';
  return 'proxima';
}

export function compararActividades(a: Actividad, b: Actividad) {
  const dia = ORDEN[a.dia] - ORDEN[b.dia];
  if (dia !== 0) return dia;
  return a.hora.localeCompare(b.hora);
}

export function elegirSiguiente(actividades: Actividad[], ahora: Date) {
  const ordenadas = [...actividades].sort(compararActividades);
  const enCurso = ordenadas.find((actividad) => estadoDe(actividad, ahora) === 'ahora');
  if (enCurso) return { actividad: enCurso, estado: 'ahora' as const };
  const proxima = ordenadas.find((actividad) => estadoDe(actividad, ahora) === 'proxima');
  if (proxima) return { actividad: proxima, estado: 'proxima' as const };
  return null;
}

export function cuentaRegresiva(ahora: Date) {
  const ms = INICIO_EVENTO.getTime() - ahora.getTime();
  if (ms <= 0) return null;
  const minutos = Math.floor(ms / 60000);
  return {
    dias: Math.floor(minutos / 1440),
    horas: Math.floor((minutos % 1440) / 60),
    min: minutos % 60,
  };
}

export function diaDelEvento(ahora: Date): Dia {
  const clave = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Guayaquil',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(ahora);
  if (clave === FECHA.sab) return 'sab';
  if (clave === FECHA.dom) return 'dom';
  return 'vie';
}

export function formatoCuando(iso: string) {
  return new Intl.DateTimeFormat('es-EC', {
    timeZone: 'America/Guayaquil',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(iso));
}

export function etiquetaAhora() {
  return new Intl.DateTimeFormat('es-EC', {
    timeZone: 'America/Guayaquil',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

export function useAhora() {
  const [ahora, setAhora] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setAhora(new Date()), 30000);
    return () => clearInterval(id);
  }, []);
  return ahora;
}

export function paraReto<T extends { retoId: string }>(items: T[], retoId?: string) {
  if (!retoId) return items;
  return items.filter((item) => item.retoId === 'todos' || item.retoId === retoId);
}
