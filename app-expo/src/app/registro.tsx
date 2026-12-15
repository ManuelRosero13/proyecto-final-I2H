import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Redirect, router } from 'expo-router';
import { useDatos } from '@/datos/Almacen';
import { Boton } from '@/components/Boton';
import { CampoTexto } from '@/components/CampoTexto';
import { Pantalla } from '@/components/Pantalla';
import { colores, estilos, fuentes } from '@/tema';

export default function Registro() {
  const { listo, sesion, retos, registrar, perfilGoogle, completarPerfilGoogle, salir, cargandoContenido, errorContenido } = useDatos();
  const [nombre, setNombre] = useState<string>();
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [clave, setClave] = useState('');
  const [seleccion, setRetoId] = useState('');
  const retoId = seleccion || retos[0]?.id || '';
  const sinRetos = retos.length === 0 && !cargandoContenido && !errorContenido;
  const guardarSinReto = Boolean(perfilGoogle && sinRetos);
  const [error, setError] = useState<string | undefined>();
  const [enviando, setEnviando] = useState(false);

  if (!listo) return <View style={{ flex: 1, backgroundColor: colores.fondo }} />;
  if (sesion?.rol === 'admin') return <Redirect href="/admin/panel" />;
  if (sesion?.rol === 'estudiante') return <Redirect href="/estudiante/agenda" />;

  return (
    <Pantalla>
      <Pressable onPress={async () => {
        if (perfilGoogle) {
          await salir();
          router.replace('/entrar');
        } else {
          router.back();
        }
      }} accessibilityRole="button" accessibilityLabel={perfilGoogle ? 'Cancelar acceso con Google' : 'Volver'} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
        <Text style={{ color: colores.primario, fontFamily: fuentes.fuerte, fontSize: 15 }}>← Volver</Text>
      </Pressable>
      <Text style={estilos.kicker}>{perfilGoogle ? 'Completa tu perfil de Google' : 'Cuenta nueva'}</Text>
      <Text accessibilityRole="header" maxFontSizeMultiplier={1.3} style={[estilos.titulo, { marginTop: 4, marginBottom: 8 }]}>
        {guardarSinReto ? 'Completa tu perfil' : 'Elige tu reto'}
      </Text>
      {!guardarSinReto ? <Text style={[estilos.nota, { marginBottom: 16 }]}>Al entrar vas a ver solo este reto, más las actividades generales.</Text> : null}
      {retos.map((reto) => {
        const activo = reto.id === retoId;
        return (
          <Pressable
            key={reto.id}
            onPress={() => setRetoId(reto.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: activo }}
            accessibilityLabel={`Reto ${reto.titulo}`}
            style={{
              borderWidth: 2,
              borderColor: activo ? colores.primario : colores.borde,
              padding: 16,
              marginBottom: 12,
            }}
          >
            <Text style={estilos.kicker}>Reto {reto.numero}</Text>
            <Text maxFontSizeMultiplier={1.3} style={[estilos.titulo, { marginTop: 4 }]}>
              {reto.titulo}
            </Text>
            <Text style={[estilos.cuerpo, { marginTop: 8 }]}>{reto.resumen}</Text>
            {activo ? <Text style={{ color: colores.acento, fontFamily: fuentes.fuerte, fontSize: 13, marginTop: 8 }}>● Este es tu reto</Text> : null}
          </Pressable>
        );
      })}
      <View style={{ height: 8 }} />
      <CampoTexto etiqueta="Nombre" valor={nombre ?? perfilGoogle?.nombre ?? ''} alCambiar={setNombre} capitalizacion="words" />
      {perfilGoogle ? <Text style={[estilos.nota, { marginBottom: 16 }]}>Correo de Google: {perfilGoogle.correo}</Text> : (
        <CampoTexto etiqueta="Correo" valor={correo} alCambiar={setCorreo} teclado="email-address" capitalizacion="none" />
      )}
      <CampoTexto etiqueta="Teléfono" valor={telefono} alCambiar={setTelefono} teclado="phone-pad" error={perfilGoogle ? error : undefined} />
      {perfilGoogle ? null : <CampoTexto etiqueta="Contraseña" valor={clave} alCambiar={setClave} seguro capitalizacion="none" ayuda="Mínimo 6 caracteres." error={error} />}
      {sinRetos ? <Text style={[estilos.nota, { marginBottom: 16 }]}>{guardarSinReto
        ? 'Todavía no hay retos publicados. Puedes guardar tu perfil ahora y la organización podrá asignarte un reto después.'
        : 'Todavía no hay retos publicados. Vuelve cuando la organización publique uno.'}</Text> : null}
      <Boton
        texto={perfilGoogle ? 'Guardar perfil' : 'Crear cuenta'}
        cargando={enviando}
        deshabilitado={!retoId && !guardarSinReto}
        alPresionar={async () => {
          setEnviando(true);
          const datos = { nombre: nombre ?? perfilGoogle?.nombre ?? '', telefono, retoId };
          const mensaje = perfilGoogle && completarPerfilGoogle
            ? await completarPerfilGoogle(datos)
            : await registrar({ ...datos, correo, clave });
          setError(mensaje ?? undefined);
          setEnviando(false);
        }}
      />
    </Pantalla>
  );
}
