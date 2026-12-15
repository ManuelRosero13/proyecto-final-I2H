import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { tieneAcceso, useDatos } from '@/datos/Almacen';
import { Encabezado, iniciales } from '@/components/Encabezado';
import { FilaEnlace } from '@/components/EstadoPantalla';
import { FilaChips } from '@/components/Chip';
import { Pantalla } from '@/components/Pantalla';
import { TarjetaSenal } from '@/components/TarjetaSenal';
import { estilos, colores } from '@/tema';

export default function Panel() {
  const { sesion, actividades, premios, anuncios, retos, usuarios, asistencias, asignarReto } = useDatos();
  const estudiantes = usuarios.filter((usuario) => usuario.rol === 'estudiante' && usuario.activo);

  return (
    <Pantalla>
      <Encabezado
        etiqueta="Admin"
        titulo="Panel"
        alPerfil={() => router.push('/admin/perfil')}
        inicialesPerfil={iniciales(sesion?.nombre ?? 'Admin')}
      />
      <TarjetaSenal
        etiqueta="Actividades publicadas"
        titulo={String(actividades.length)}
        texto="El estudiante ve las generales y las de su reto. Los cambios quedan en este navegador."
        textoAccion="Editar la agenda"
        alPresionar={() => router.push('/admin/agenda')}
      />
      <View style={{ marginTop: 8 }}>
        <FilaEnlace titulo="Premios" detalle={`${premios.length} publicados`} alPresionar={() => router.push('/admin/premios')} />
        <FilaEnlace titulo="Avisos" detalle={`${anuncios.length} publicados`} alPresionar={() => router.push('/admin/anuncios')} />
        <FilaEnlace titulo="Textos de los retos" detalle="Cambia el resumen y la sala de mentoría" alPresionar={() => router.push('/admin/retos')} />
        <FilaEnlace titulo="Mentores" detalle="Publica y edita fichas de mentores" alPresionar={() => router.push('/admin/mentores')} />
        <FilaEnlace titulo="Auspiciantes" detalle="Publica y edita fichas de auspiciantes" alPresionar={() => router.push('/admin/auspiciantes')} />
        <FilaEnlace titulo="Confirmar asistencia" detalle="El pase abre mentorías y material de quien pagó" alPresionar={() => router.push('/admin/verificar')} />
      </View>

      <Text style={[estilos.kicker, { marginTop: 28 }]}>Estudiantes</Text>
      <Text style={[estilos.nota, { marginTop: 6, marginBottom: 8 }]}>Al cambiar el reto, su inicio muestra solo ese.</Text>
      {estudiantes.map((estudiante) => (
        <View key={estudiante.id} style={{ paddingVertical: 12, borderTopWidth: 1, borderTopColor: colores.borde }}>
          <Text style={estilos.encabezado}>{estudiante.nombre}</Text>
          <Text style={estilos.nota}>
            {estudiante.codigo} · {estudiante.correo}
          </Text>
          <Text style={{ color: tieneAcceso(asistencias, estudiante.id) ? colores.acento : colores.textoSuave, fontFamily: estilos.nota.fontFamily, fontSize: 13, marginTop: 4 }}>
            {tieneAcceso(asistencias, estudiante.id) ? 'Asistencia confirmada' : 'Asistencia pendiente'}
          </Text>
          <View style={{ marginTop: 8 }}>
            <FilaChips
              opciones={retos.map((reto) => ({ id: reto.id, texto: reto.titulo }))}
              valor={estudiante.retoId ?? ''}
              alElegir={(retoId) => asignarReto(estudiante.id, retoId)}
            />
          </View>
        </View>
      ))}
    </Pantalla>
  );
}
