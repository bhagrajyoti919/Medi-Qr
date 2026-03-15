import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Animated, ImageBackground, Image } from 'react-native';
import { useAppSelector } from '../../store/hooks';

const CardScreen: React.FC = () => {
  const profile = useAppSelector(s => s.profile.profile);
  const [isFlipped, setIsFlipped] = useState(false);
  const flipAnim = React.useRef(new Animated.Value(0)).current;

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa', alignItems: 'center', justifyContent: 'center', padding: 20 },
    header: { position: 'absolute', top: 40, width: '100%', alignItems: 'center' },
    headerTitle: { fontSize: 22, fontWeight: '700', color: '#2c3e50' },
    cardWrapper: { width: 350, height: 220 },
    card: { width: '100%', height: '100%' },
    face: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      borderRadius: 15,
      padding: 20,
      backfaceVisibility: 'hidden',
      overflow: 'hidden',
      elevation: 5,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 10,
    },
    front: { backgroundColor: '#0045c7' },
    back: { backgroundColor: '#ff2c7d' },
    mapOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.2 },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    chip: { width: 50, height: 40, resizeMode: 'contain' },
    visa: { width: 50, height: 30, resizeMode: 'contain' },
    patientId: { color: '#fff', fontSize: 24, letterSpacing: 2, marginTop: 10, fontWeight: '600' },
    labelRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30 },
    label: { color: '#ddd', fontSize: 10, fontWeight: '500' },
    valueRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 },
    value: { color: '#fff', fontSize: 16, fontWeight: '700' },
    blackBar: { backgroundColor: '#222', height: 40, width: '120%', marginLeft: -20, marginTop: 10 },
    cvvContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 20, backgroundColor: '#fff', padding: 5, borderRadius: 4 },
    pattern: { height: 30, flex: 1, marginRight: 10 },
    cvvText: { color: '#000', fontWeight: '700', fontSize: 16, paddingHorizontal: 10 },
    backText: { color: '#fff', fontSize: 10, marginTop: 20, lineHeight: 14, textAlign: 'center' },
    signatureRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
    signatureLabel: { color: '#fff', fontSize: 8, fontWeight: '700' },
    footer: { position: 'absolute', bottom: 40, width: '100%', alignItems: 'center' },
    footerText: { fontSize: 14, color: '#666', fontStyle: 'italic' }
  });

  const handleFlip = () => {
    const toValue = isFlipped ? 0 : 1;
    Animated.spring(flipAnim, {
      toValue,
      friction: 8,
      tension: 10,
      useNativeDriver: true,
    }).start();
    setIsFlipped(!isFlipped);
  };

  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  const frontAnimatedStyle = { transform: [{ rotateY: frontInterpolate }] };
  const backAnimatedStyle = { transform: [{ rotateY: backInterpolate }] };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MediQR Card</Text>
      </View>

      <TouchableOpacity activeOpacity={1} onPress={handleFlip} style={styles.cardWrapper}>
        <View style={styles.card}>
          <Animated.View style={[styles.face, styles.front, frontAnimatedStyle]}>
            <View style={[styles.mapOverlay, { backgroundColor: 'rgba(255,255,255,0.1)' }]} />
            <View style={styles.row}>
              <View style={[styles.chip, { backgroundColor: '#ffd700', borderRadius: 4, width: 40, height: 30 }]} />
              <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 20 }}>MediQR</Text>
            </View>
            <Text style={styles.patientId}>{profile?.patientId || '#### #### #### ####'}</Text>
            <View style={styles.labelRow}>
              <Text style={styles.label}>PATIENT NAME</Text>
              <Text style={styles.label}>BLOOD GROUP</Text>
            </View>
            <View style={styles.valueRow}>
              <Text style={styles.value}>{profile?.fullName?.toUpperCase() || 'JOHN DOE'}</Text>
              <Text style={styles.value}>{profile?.bloodGroup || 'O+'}</Text>
            </View>
          </Animated.View>

          <Animated.View style={[styles.face, styles.back, backAnimatedStyle]}>
            <View style={[styles.mapOverlay, { backgroundColor: 'rgba(255,255,255,0.1)' }]} />
            <View style={styles.blackBar} />
            <View style={styles.cvvContainer}>
              <View style={{ height: 30, flex: 1, backgroundColor: '#eee', borderRadius: 2 }} />
              <Text style={styles.cvvText}>824</Text>
            </View>
            <Text style={styles.backText}>
              This digital health card is powered by MediQR. Scan the QR code on the back of your physical card to access medical history and emergency details.
            </Text>
            <View style={styles.signatureRow}>
              <Text style={styles.signatureLabel}>AUTHORIZED SIGNATURE</Text>
              <Text style={{ color: '#fff', fontStyle: 'italic', fontWeight: 'bold' }}>MediQR</Text>
            </View>
          </Animated.View>
        </View>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Tap the card to flip</Text>
      </View>
    </View>
  );
};

export default CardScreen;
