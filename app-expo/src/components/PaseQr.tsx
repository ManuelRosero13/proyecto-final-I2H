import { View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { colores } from '@/tema';

export function valorPase(codigo: string) {
  return `I2H2027:${codigo}`;
}

export function PaseQr({ codigo }: { codigo: string }) {
  return (
    <View style={{ backgroundColor: '#FFFFFF', padding: 12, alignSelf: 'center' }} accessibilityLabel={`Código QR del pase ${codigo}`}>
      <QRCode value={valorPase(codigo)} size={208} color={colores.tinta} backgroundColor="#FFFFFF" />
    </View>
  );
}
