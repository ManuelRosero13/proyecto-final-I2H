import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Redirect, router } from 'expo-router';
import { useDatos } from '@/datos/Almacen';
import { Boton } from '@/components/Boton';
import { CampoTexto } from '@/components/CampoTexto';
import { Pantalla } from '@/components/Pantalla';
import { colores, estilos, fuentes } from '@/tema';

export default function Registro() {
  const { listo, sesion, retos, registrar } = useDatos();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [clave, setClave] = useState('');
  const [retoId, setRetoId] = useState('');
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    if (!retoId && retos[0]) setRetoId(retos[0].id);
  }, [retoId, retos]);

  if (!listo) return <View style={{ flex: 1, backgroundColor: colores.fondo }} />;
  if (sesion?.rol === 'admin') return <Redirect href="/admin/panel" />;
  if (sesion?.rol === 'estudiante') return <Redirect href="/estudiante/inicio" />;

  return (
    <Pantalla>
      <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Volver" style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
        <Text style={{ color: colores.primario, fontFamily: fuentes.fuerte, fontSize: 15 }}>← Volver</Text>
      </Pressable>
      <Text style={estilos.kicker}>Cuenta nueva</Text>
      <Text accessibilityRole="header" maxFontSizeMultiplier={1.3} style={[estilos.titulo, { marginTop: 4, marginBottom: 8 }]}>
        Elige tu reto
      </Text>
      <Text style={[estilos.nota, { marginBottom: 16 }]}>Al entrar vas a ver solo este reto, más las actividades generales.</Text>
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
      <CampoTexto etiqueta="Nombre" valor={nombre} alCambiar={setNombre} capitalizacion="words" />
      <CampoTexto etiqueta="Correo" valor={correo} alCambiar={setCorreo} teclado="email-address" capitalizacion="none" />
      <CampoTexto etiqueta="Teléfono" valor={telefono} alCambiar={setTelefono} teclado="phone-pad" />
      <CampoTexto etiqueta="Contraseña" valor={clave} alCambiar={setClave} seguro capitalizacion="none" ayuda="Mínimo 6 caracteres." error={error} />
      <Boton
        texto="Crear cuenta"
        alPresionar={() => {
          const mensaje = registrar({ nombre, correo, telefono, clave, retoId });
          setError(mensaje ?? undefined);
        }}
      />
    </Pantalla>
  );
}
