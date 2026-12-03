import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { tieneAcceso, useDatos } from '@/datos/Almacen';
import { Chip } from '@/components/Chip';
import { Encabezado, iniciales } from '@/components/Encabezado';
import { FilaEnlace } from '@/components/EstadoPantalla';
import { Pantalla } from '@/components/Pantalla';
import { TarjetaSenal } from '@/components/TarjetaSenal';
import { edificioPorId } from '@/datos/campus';
import { cuentaRegresiva, elegirSiguiente, paraReto, useAhora } from '@/datos/tiempo';
import { colores, estilos, fuentes } from '@/tema';

export default function InicioEstudiante() {
  const { sesion, retos, actividades, premios, anuncios, asistencias } = useDatos();
  const ahora = useAhora();
  const acceso = tieneAcceso(asistencias, sesion?.id);
  const reto = retos.find((item) => item.id === sesion?.retoId);
  const propias = paraReto(actividades, sesion?.retoId);
  const visibles = acceso ? propias : propias.filter((actividad) => !actividad.reservado);
  const siguiente = elegirSiguiente(visibles, ahora);
  const faltan = cuentaRegresiva(ahora);
  const premiosPropios = paraReto(premios, sesion?.retoId);
  const urgente = anuncios.find((anuncio) => anuncio.urgente);
  const edificio = siguiente ? edificioPorId(siguiente.actividad.edificioId) : null;

  if (!reto || !sesion) {
    return (
      <Pantalla>
        <Encabezado etiqueta="Tu reto" titulo="Sin reto" alPerfil={() => router.push('/estudiante/perfil')} inicialesPerfil={iniciales(sesion?.nombre ?? 'S')} />
        <Text style={estilos.cuerpo}>Pídele a la organización que te asigne un reto.</Text>
      </Pantalla>
    );
  }

  return (
    <Pantalla>
      <Encabezado
        etiqueta="Tu reto"
        titulo={reto.titulo}
        alPerfil={() => router.push('/estudiante/perfil')}
        inicialesPerfil={iniciales(sesion.nombre)}
      />
      <Text style={[estilos.nota, { marginBottom: 16 }]}>
        {acceso
          ? 'Asistencia confirmada. Ya ves mentorías y el material de quien pagó.'
          : 'Ves el resumen de tu reto. La mentoría y el material se abren cuando confirmen tu asistencia.'}
      </Text>

      {urgente ? (
        <View style={{ borderLeftWidth: 6, borderLeftColor: siguiente?.estado === 'ahora' ? colores.texto : colores.acento, backgroundColor: colores.superficie, padding: 16, marginBottom: 16 }}>
          <Text style={{ color: siguiente?.estado === 'ahora' ? colores.texto : colores.acento, fontFamily: fuentes.fuerte, fontSize: 13 }}>! URGENTE</Text>
          <Text style={[estilos.encabezado, { marginTop: 6 }]}>{urgente.titulo}</Text>
          <Text style={[estilos.cuerpo, { marginTop: 4 }]}>{urgente.mensaje}</Text>
        </View>
      ) : null}

      <TarjetaSenal etiqueta={`Reto ${reto.numero}`} texto={reto.resumen} textoAccion="Ver el reto" alPresionar={() => router.push('/estudiante/reto')}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
          {reto.categorias.map((categoria) => (
            <Chip key={categoria} texto={categoria} tono="claro" />
          ))}
        </View>
      </TarjetaSenal>

      {!acceso ? (
        <View style={{ marginTop: 16, borderWidth: 1, borderColor: colores.borde, padding: 16 }}>
          <Text style={estilos.kicker}>Acceso de pago</Text>
          <Text style={[estilos.encabezado, { marginTop: 8 }]}>Mentoría y material cerrados</Text>
          <Text style={[estilos.cuerpo, { marginTop: 6 }]}>
            Muestra tu pase en el check-in. Cuando confirmen tu asistencia, ves la sala, los horarios y el material del reto.
          </Text>
        </View>
      ) : null}

      {faltan ? (
        <View style={{ marginTop: 24 }}>
          <Text style={estilos.kicker}>Faltan</Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
            {[
              { n: faltan.dias, e: 'Días' },
              { n: faltan.horas, e: 'Horas' },
              { n: faltan.min, e: 'Min' },
            ].map((bloque) => (
              <View key={bloque.e} style={{ flex: 1, backgroundColor: colores.superficie, borderWidth: 1, borderColor: colores.borde, padding: 12 }}>
                <Text maxFontSizeMultiplier={1.3} style={estilos.tituloGrande}>
                  {bloque.n}
                </Text>
                <Text style={estilos.etiqueta}>{bloque.e}</Text>
              </View>
            ))}
          </View>
          <Text style={[estilos.nota, { marginTop: 8 }]}>19–21 de febrero de 2027 · Campus Cumbayá.</Text>
        </View>
      ) : null}

      {siguiente ? (
        <View style={{ marginTop: 24 }}>
          <Text style={estilos.kicker}>{siguiente.estado === 'ahora' ? 'Ahora' : 'Próximo'}</Text>
          <View style={{ flexDirection: 'row', gap: 12, marginTop: 8 }}>
            <Text style={[estilos.hora, siguiente.estado === 'ahora' && { color: colores.acento }]}>{siguiente.actividad.hora}</Text>
            <View style={{ flex: 1 }}>
              {siguiente.estado === 'ahora' ? <Text style={{ color: colores.acento, fontFamily: fuentes.fuerte, fontSize: 13 }}>● EN CURSO</Text> : null}
              <Text style={estilos.encabezado}>{siguiente.actividad.titulo}</Text>
              <Text style={estilos.nota}>{siguiente.actividad.lugar}</Text>
            </View>
          </View>
          <View style={{ marginTop: 8 }}>
            <FilaEnlace
              titulo="Cómo llegar"
              detalle={edificio?.nombre ?? siguiente.actividad.lugar}
              alPresionar={() => router.push({ pathname: '/estudiante/mapa', params: { edificio: siguiente.actividad.edificioId } })}
            />
          </View>
        </View>
      ) : null}

      <View style={{ marginTop: 8 }}>
        <FilaEnlace
          titulo="Premios de tu reto"
          detalle={premiosPropios.length ? premiosPropios.map((premio) => premio.titulo).join(' · ') : 'Todavía no hay premios publicados.'}
          alPresionar={() => router.push('/estudiante/premios')}
        />
        <FilaEnlace
          titulo="Avisos"
          detalle={anuncios.length ? `${anuncios.length} aviso${anuncios.length === 1 ? '' : 's'}` : 'Todavía no hay avisos.'}
          alPresionar={() => router.push('/estudiante/anuncios')}
        />
      </View>
    </Pantalla>
  );
}
