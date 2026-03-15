import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { useDispatch } from 'react-redux';
import { setProfile } from '../../store/profileSlice';
import { fetchProfileFromQR } from '../../services/qrService';
import QRScannerView from '../../components/QRScannerView';

const QRScannerScreen: React.FC<any> = ({ navigation }) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = async ({ data }: { data: string }) => {
    setScanned(true);
    try {
      const payload = await fetchProfileFromQR(data);
      // payload expected: { profile, reports }
      if (payload?.profile) {
        dispatch(setProfile(payload.profile));
      }
    } catch (err) {
      Alert.alert('Invalid QR', 'Could not fetch profile from QR code.');
      setScanned(false);
    }
  };

  const skipToMain = () => {
    dispatch(setProfile({
      id: 'guest-user',
      name: 'Guest User',
      age: 25,
      gender: 'Not Specified'
    }));
  };

  if (hasPermission === null) return <Text>Requesting camera permission...</Text>;
  if (hasPermission === false) return <Text>No access to camera</Text>;

  return (
    <View style={styles.container}>
      <QRScannerView onScanned={handleBarCodeScanned} disabled={scanned} />
      <View style={styles.footer}>
        <Button title={scanned ? 'Tap to Scan Again' : 'Scanning...'} onPress={() => setScanned(false)} />
        <View style={{ marginTop: 12 }}>
          <Button title="Skip to Main Page" color="#fff" onPress={skipToMain} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  footer: { position: 'absolute', bottom: 40, left: 20, right: 20 },
});

export default QRScannerScreen;