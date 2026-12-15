import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useDatos } from '@/datos/Almacen';
import { Boton } from '@/components/Boton';
import { CampoTexto } from '@/components/CampoTexto';
import { Encabezado } from '@/components/Encabezado';
import { Pantalla } from '@/components/Pantalla';
import { etiquetaAhora } from '@/datos/tiempo';
import { colores, estilos, fuentes } from '@/tema';

export default function AnunciosAdmin() {
  const { anuncios, publicarAnuncio, quitarAnuncio } = useDatos();
  const [titulo, setTitulo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [urgente, setUrgente] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [guardando, setGuardando] = useState(false);

  return (
    <Pantalla>
      <Encabezado etiqueta="Publicar" titulo="Avisos" alVolver={() => router.back()} />
      <Text style={[estilos.nota, { marginBottom: 16 }]}>Un aviso urgente aparece arriba del reto del estudiante.</Text>
      <CampoTexto etiqueta="Título" valor={titulo} alCambiar={setTitulo} />
      <CampoTexto etiqueta="Mensaje" valor={mensaje} alCambiar={setMensaje} error={error} />
      <Boton texto={urgente ? 'Marcado como urgente' : 'Marcar como urgente'} variante={urgente ? 'primario' : 'secundario'} alPresionar={() => setUrgente((valor) => !valor)} />
      <View style={{ height: 12 }} />
      <Boton
        texto="Publicar aviso"
        cargando={guardando}
        alPresionar={async () => {
          if (!titulo.trim() || !mensaje.trim()) {
            setError('Escribe el título y el mensaje.');
            return;
          }
          setGuardando(true);
          const resultado = await publicarAnuncio({ titulo: titulo.trim(), mensaje: mensaje.trim(), urgente, cuando: etiquetaAhora() });
          setGuardando(false);
          if (resultado === false) return;
          setTitulo('');
          setMensaje('');
          setUrgente(false);
          setError(undefined);
        }}
      />
      <Text style={[estilos.kicker, { marginTop: 32 }]}>Publicados</Text>
      {anuncios.length === 0 ? <Text style={[estilos.cuerpo, { marginTop: 8 }]}>Todavía no hay avisos.</Text> : null}
      {anuncios.map((anuncio) => (
        <View key={anuncio.id} style={{ borderTopWidth: 1, borderTopColor: colores.borde, paddingVertical: 12 }}>
          {anuncio.urgente ? <Text style={{ color: colores.acento, fontFamily: fuentes.fuerte, fontSize: 13 }}>! URGENTE</Text> : null}
          <Text style={estilos.encabezado}>{anuncio.titulo}</Text>
          <Text style={estilos.cuerpo}>{anuncio.mensaje}</Text>
          <Text style={estilos.nota}>{anuncio.cuando}</Text>
          <Pressable onPress={() => quitarAnuncio(anuncio.id)} accessibilityRole="button" style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
            <Text style={{ color: colores.error, fontFamily: fuentes.fuerte, fontSize: 15 }}>Quitar</Text>
          </Pressable>
        </View>
      ))}
    </Pantalla>
  );
}
