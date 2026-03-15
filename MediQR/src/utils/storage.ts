import AsyncStorage from '@react-native-async-storage/async-storage';

const TRANSIENT_PREFIX = 'transient:';

export async function setTransient(key: string, value: any) {
  await AsyncStorage.setItem(TRANSIENT_PREFIX + key, JSON.stringify(value));
}
export async function getTransient(key: string) {
  const v = await AsyncStorage.getItem(TRANSIENT_PREFIX + key);
  return v ? JSON.parse(v) : null;
}
export async function clearTransient() {
  const keys = await AsyncStorage.getAllKeys();
  const transientKeys = keys.filter(k => k.startsWith(TRANSIENT_PREFIX));
  if (transientKeys.length) await AsyncStorage.multiRemove(transientKeys);
}