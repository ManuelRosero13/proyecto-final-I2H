import { useCallback, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDatos } from '@/datos/Almacen';
import { Boton } from '@/components/Boton';
import { CampoTexto } from '@/components/CampoTexto';
import { Encabezado, iniciales } from '@/components/Encabezado';
import { Pantalla } from '@/components/Pantalla';
import { formatoCuando } from '@/datos/tiempo';
import { colores, estilos, fuentes } from '@/tema';
import type { Usuario } from '@/tipos';

export default function Verificar() {
  const { sesion, retos, asistencias, usuarios, buscarPase, confirmarAsistencia } = useDatos();
  const [permiso, pedirPermiso] = useCameraPermissions();
  const insets = useSafeAreaInsets();
  const [codigo, setCodigo] = useState('');
  const [persona, setPersona] = useState<Usuario | null>(null);
  const [error, setError] = useState<string | undefined>();
  const [aviso, setAviso] = useState<string | undefined>();
  const [camara, setCamara] = useState(false);
  const bloqueo = useRef(false);

  const recientes = asistencias.slice(0, 8);

  useFocusEffect(
    useCallback(() => {
      return () => setCamara(false);
    }, []),
  );

  async function aplicar(entrada: string) {
    const encontrada = buscarPase(entrada);
    setCodigo(entrada);
    if (!encontrada) {
      setPersona(null);
      setAviso(undefined);
      setError('No hay un pase con ese código.');
      return false;
    }
    const resultado = await confirmarAsistencia(entrada);
    if (resultado === 'error' || resultado === 'no') {
      setAviso(undefined);
      setError('No pudimos confirmar el pase. Revisa el código y reintenta.');
      return false;
    }
    setPersona(encontrada);
    setError(undefined);
    setAviso(
      resultado === 'ya'
        ? 'Asistencia ya confirmada. Sigue con acceso a mentorías y material.'
        : 'Asistencia confirmada. Ya puede ver mentorías y el material de quien pagó.',
    );
    return true;
  }

  async function abrirCamara() {
    if (!permiso?.granted) {
      const respuesta = await pedirPermiso();
      if (!respuesta.granted) {
        setError(
          respuesta.canAskAgain
            ? 'Permite la cámara para escanear el pase.'
            : 'Activa la cámara en los ajustes del teléfono para escanear el pase.',
        );
        return;
      }
    }
    bloqueo.current = false;
    setError(undefined);
    setCamara(true);
  }

  async function alEscanear(data: string) {
    if (bloqueo.current) return;
    bloqueo.current = true;
    const valido = await aplicar(data);
    if (valido) {
      setCamara(false);
      return;
    }
    setTimeout(() => {
      bloqueo.current = false;
    }, 1500);
  }

  return (
    <View style={{ flex: 1, backgroundColor: colores.fondo }}>
      {camara ? (
        <View style={{ height: 320 + insets.top, paddingTop: insets.top, backgroundColor: colores.tinta }}>
          <CameraView
            style={{ flex: 1 }}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
            onBarcodeScanned={(resultado) => alEscanear(resultado.data)}
            onMountError={() => {
              setCamara(false);
              setError('No se pudo abrir la cámara. Escribe el código del pase.');
            }}
          />
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              top: insets.top + 36,
              left: 48,
              right: 48,
              bottom: 72,
              borderWidth: 2,
              borderColor: colores.acento,
            }}
          />
          <Text
            style={{
              position: 'absolute',
              top: insets.top + 8,
              left: 16,
              right: 16,
              color: colores.texto,
              fontFamily: fuentes.fuerte,
              fontSize: 13,
              textAlign: 'center',
            }}
          >
            Apunta al QR del pase
          </Text>
          <Pressable
            onPress={() => setCamara(false)}
            accessibilityRole="button"
            accessibilityLabel="Cerrar cámara"
            style={{
              position: 'absolute',
              left: 16,
              right: 16,
              bottom: 12,
              minHeight: 48,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: colores.primario,
            }}
          >
            <Text style={{ color: colores.tinta, fontFamily: fuentes.fuerte, fontSize: 15 }}>Cerrar cámara</Text>
          </Pressable>
        </View>
      ) : null}

      <Pantalla>
        <Encabezado
          etiqueta="Check-in"
          titulo="Asistencia"
          alPerfil={() => router.push('/admin/perfil')}
          inicialesPerfil={iniciales(sesion?.nombre ?? '')}
        />
        <Text style={[estilos.nota, { marginBottom: 16 }]}>
          Escanea el pase de quien pagó. Eso confirma la asistencia y abre mentorías y material.
        </Text>
        <Boton texto="Escanear con la cámara" alPresionar={abrirCamara} />
        <View style={{ height: 16 }} />
        <CampoTexto
          etiqueta="Código del pase"
          valor={codigo}
          alCambiar={setCodigo}
          capitalizacion="characters"
          error={error}
          ayuda="Por ejemplo VG-1042"
        />
        <Boton texto="Confirmar asistencia" variante="secundario" alPresionar={() => aplicar(codigo)} />

        {persona ? (
          <View style={{ backgroundColor: colores.superficie, borderWidth: 1, borderColor: colores.borde, padding: 16, marginTop: 20 }}>
            <Text style={{ color: colores.acento, fontFamily: fuentes.fuerte, fontSize: 13 }}>✓ ASISTENCIA CONFIRMADA</Text>
            <Text maxFontSizeMultiplier={1.3} style={[estilos.titulo, { marginTop: 8 }]}>
              {persona.nombre}
            </Text>
            <Text style={[estilos.cuerpo, { marginTop: 8 }]}>{retos.find((reto) => reto.id === persona.retoId)?.titulo ?? 'Sin reto'}</Text>
            <Text style={estilos.nota}>
              {persona.codigo} · {persona.telefono}
            </Text>
            <Text style={[estilos.nota, { marginTop: 4 }]}>{persona.correo}</Text>
            {aviso ? <Text style={{ color: colores.acento, fontFamily: fuentes.fuerte, fontSize: 15, marginTop: 12 }}>{aviso}</Text> : null}
            <View style={{ marginTop: 16 }}>
              <Boton texto="Escanear otro pase" variante="secundario" alPresionar={abrirCamara} />
            </View>
          </View>
        ) : null}

        <Text style={[estilos.kicker, { marginTop: 32 }]}>Asistencias confirmadas</Text>
        {recientes.length === 0 ? <Text style={[estilos.cuerpo, { marginTop: 8 }]}>Todavía no confirmas ninguna asistencia.</Text> : null}
        {recientes.map((asistencia) => {
          const estudiante = usuarios.find((usuario) => usuario.id === asistencia.estudianteId);
          return (
            <View key={asistencia.id} style={{ borderTopWidth: 1, borderTopColor: colores.borde, paddingVertical: 12 }}>
              <Text style={estilos.encabezado}>{estudiante?.nombre ?? 'Estudiante'}</Text>
              <Text style={estilos.nota}>
                {estudiante?.codigo} · {formatoCuando(asistencia.cuando)}
              </Text>
            </View>
          );
        })}
      </Pantalla>
    </View>
  );
}
