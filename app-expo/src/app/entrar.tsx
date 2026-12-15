import { useState } from 'react';
import { Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Redirect, router } from 'expo-router';
import { useDatos } from '@/datos/Almacen';
import { Boton } from '@/components/Boton';
import { CampoTexto } from '@/components/CampoTexto';
import { Pantalla } from '@/components/Pantalla';
import { logo, noobySaludando } from '@/marca';
import { colores, espacio, estilos } from '@/tema';

const PRUEBAS = [
  { nombre: 'Sofía Andrade', detalle: 'Estudiante · Videojuegos', correo: 'sofia@usfq.edu.ec', clave: 'hack2027' },
  { nombre: 'Mateo Villacís', detalle: 'Estudiante · Apps', correo: 'mateo@usfq.edu.ec', clave: 'hack2027' },
  { nombre: 'Ana Ruiz', detalle: 'Administración', correo: 'admin@interact2hack.com', clave: 'hack2027' },
];

export default function Entrar() {
  const { listo, sesion, entrar, conectado, entrarConGoogle, perfilGoogle } = useDatos();
  const [correo, setCorreo] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [enviando, setEnviando] = useState(false);

  if (!listo) return <View style={{ flex: 1, backgroundColor: colores.fondo }} />;
  if (sesion?.rol === 'admin') return <Redirect href="/admin/panel" />;
  if (sesion?.rol === 'estudiante') return <Redirect href="/estudiante/agenda" />;
  if (perfilGoogle) return <Redirect href="/registro" />;

  async function enviar(siguienteCorreo = correo, siguienteClave = clave) {
    setEnviando(true);
    const mensaje = await entrar(siguienteCorreo, siguienteClave);
    setError(mensaje ?? undefined);
    setEnviando(false);
  }

  return (
    <Pantalla>
      <View style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'center', width: '100%', maxWidth: 292 + espacio.s, gap: espacio.s, marginBottom: espacio.xl }}>
        <Image source={logo} style={{ flex: 1, maxWidth: 220, height: 80, mixBlendMode: 'screen' }} contentFit="contain" accessibilityLabel="Interact2Hack" />
        <Image source={noobySaludando} style={{ width: 72, height: 80 }} contentFit="contain" accessible={false} />
      </View>
      <Text style={estilos.kicker}>Cuenta</Text>
      <Text accessibilityRole="header" maxFontSizeMultiplier={1.3} style={[estilos.titulo, { marginTop: 4, marginBottom: 20 }]}>
        Entrar
      </Text>
      <CampoTexto etiqueta="Correo" valor={correo} alCambiar={setCorreo} teclado="email-address" capitalizacion="none" error={error} />
      <CampoTexto etiqueta="Contraseña" valor={clave} alCambiar={setClave} seguro capitalizacion="none" />
      <Boton texto="Entrar" cargando={enviando} alPresionar={() => enviar()} />
      {entrarConGoogle ? (
        <View style={{ marginTop: espacio.m }}>
          <Boton texto="Continuar con Google" variante="secundario" deshabilitado={enviando} alPresionar={async () => {
            setEnviando(true);
            setError((await entrarConGoogle()) ?? undefined);
            setEnviando(false);
          }} />
        </View>
      ) : null}
      <View style={{ height: 12 }} />
      <Boton texto="Crear cuenta" variante="secundario" alPresionar={() => router.push('/registro')} />
      {!conectado ? <>
      <Text style={[estilos.etiqueta, { marginTop: 32, marginBottom: 8 }]}>Cuentas de prueba</Text>
      {PRUEBAS.map((cuenta) => (
        <View key={cuenta.correo} style={{ borderTopWidth: 1, borderTopColor: colores.borde, paddingVertical: 12 }}>
          <Text style={estilos.encabezado}>{cuenta.nombre}</Text>
          <Text style={estilos.nota}>{cuenta.detalle}</Text>
          <View style={{ marginTop: 8, alignSelf: 'flex-start' }}>
            <Boton
              texto="Usar esta cuenta"
              variante="enlace"
              alPresionar={() => {
                setCorreo(cuenta.correo);
                setClave(cuenta.clave);
                enviar(cuenta.correo, cuenta.clave);
              }}
            />
          </View>
        </View>
      ))}
      <Text style={[estilos.nota, { marginTop: 8 }]}>Contraseña de prueba: hack2027</Text>
      </> : null}
    </Pantalla>
  );
}
