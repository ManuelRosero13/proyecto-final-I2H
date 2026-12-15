import { useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { EmailAuthProvider, linkWithCredential } from 'firebase/auth';
import { useDatos } from '@/datos/Almacen';
import { firebase } from '@/datos/firebase';
import { Boton } from '@/components/Boton';
import { CampoTexto } from '@/components/CampoTexto';
import { Encabezado } from '@/components/Encabezado';
import { Pantalla } from '@/components/Pantalla';
import { colores, estilos } from '@/tema';

export default function PerfilAdmin() {
  const { sesion, salir, restablecer, conectado } = useDatos();
  const [clave, cambiarClave] = useState('');
  const [confirmacion, cambiarConfirmacion] = useState('');
  const [guardando, cambiarGuardando] = useState(false);
  const [vinculada, cambiarVinculada] = useState(false);
  const [error, cambiarError] = useState('');
  const usuario = firebase?.auth.currentUser;
  const puedeVincular = conectado && usuario?.email
    && usuario.providerData.some(({ providerId }) => providerId === 'google.com')
    && !usuario.providerData.some(({ providerId }) => providerId === 'password');

  async function vincularClave() {
    if (guardando || !puedeVincular || !usuario?.email || firebase?.auth.currentUser !== usuario) return;
    if (clave.length < 12 || clave !== confirmacion) {
      cambiarError(clave.length < 12 ? 'Usa al menos 12 caracteres.' : 'Las contraseñas deben coincidir.');
      return;
    }

    cambiarError('');
    cambiarGuardando(true);
    try {
      await linkWithCredential(usuario, EmailAuthProvider.credential(usuario.email, clave));
      cambiarClave('');
      cambiarConfirmacion('');
      cambiarVinculada(true);
    } catch (fallo) {
      const codigo = typeof fallo === 'object' && fallo !== null && 'code' in fallo ? fallo.code : '';
      cambiarError(codigo === 'auth/requires-recent-login'
        ? 'Vuelve a iniciar sesión con Google e inténtalo de nuevo.'
        : codigo === 'auth/weak-password' || codigo === 'auth/password-does-not-meet-requirements'
          ? 'Elige una contraseña más fuerte.'
          : 'No pudimos vincular la contraseña. Revisa tu conexión e inténtalo de nuevo.');
    } finally {
      cambiarGuardando(false);
    }
  }

  return (
    <Pantalla>
      <Encabezado etiqueta="Admin" titulo={sesion?.nombre ?? 'Cuenta'} alVolver={() => router.back()} />
      <View style={{ borderTopWidth: 1, borderTopColor: colores.borde, paddingVertical: 12 }}>
        <Text style={estilos.etiqueta}>Correo</Text>
        <Text style={[estilos.cuerpo, { marginTop: 4 }]}>{sesion?.correo}</Text>
      </View>
      <Text style={[estilos.nota, { marginVertical: 16 }]}>{conectado ? 'Los cambios se sincronizan con Firestore.' : 'Los cambios se guardan en este dispositivo.'}</Text>
      {puedeVincular && !vinculada ? (
        <View style={{ marginBottom: 24 }}>
          <CampoTexto etiqueta="Nueva contraseña" valor={clave} alCambiar={cambiarClave} seguro capitalizacion="none" ayuda="Usa al menos 12 caracteres." />
          <CampoTexto etiqueta="Confirma tu contraseña" valor={confirmacion} alCambiar={cambiarConfirmacion} seguro capitalizacion="none" error={error} />
          <Boton texto="Vincular contraseña" cargando={guardando} alPresionar={vincularClave} />
        </View>
      ) : null}
      {vinculada ? (
        <Text style={estilos.nota} accessibilityLiveRegion="polite">Contraseña vinculada. Ya puedes entrar con tu correo y contraseña.</Text>
      ) : null}
      <Boton texto="Cerrar sesión" variante="enlace" deshabilitado={guardando} alPresionar={salir} />
      <View style={{ height: 24 }} />
      <Boton
        texto={conectado ? 'Cargar datos de ejemplo faltantes' : 'Restablecer datos de prueba'}
        variante="secundario"
        alPresionar={() => {
          restablecer();
        }}
      />
    </Pantalla>
  );
}
