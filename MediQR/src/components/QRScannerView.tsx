import React from 'react';
import { StyleSheet } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';

type Props = {
  onScanned: ({ data }: { data: string }) => void;
  disabled?: boolean;
};

const QRScannerView: React.FC<Props> = ({ onScanned, disabled }) => {
  return (
    <BarCodeScanner
      onBarCodeScanned={disabled ? undefined : onScanned}
      style={StyleSheet.absoluteFillObject}
    />
  );
};

export default QRScannerView;
