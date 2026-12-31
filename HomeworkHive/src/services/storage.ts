import AsyncStorage from '@react-native-async-storage/async-storage';

import { createSeedSnapshot, HomeworkHiveSnapshot } from '../data/seedData';

const SNAPSHOT_KEY = 'homeworkhive:snapshot:v1';

export async function loadSnapshot(): Promise<HomeworkHiveSnapshot> {
  try {
    const raw = await AsyncStorage.getItem(SNAPSHOT_KEY);
    if (!raw) {
      const seed = createSeedSnapshot();
      await AsyncStorage.setItem(SNAPSHOT_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as HomeworkHiveSnapshot;
  } catch {
    return createSeedSnapshot();
  }
}

export async function saveSnapshot(snapshot: HomeworkHiveSnapshot): Promise<void> {
  try {
    await AsyncStorage.setItem(SNAPSHOT_KEY, JSON.stringify(snapshot));
  } catch {
    // Keep in-memory state usable even if storage write fails.
  }
}

export async function resetSnapshot(): Promise<HomeworkHiveSnapshot> {
  const seed = createSeedSnapshot();
  await saveSnapshot(seed);
  return seed;
}
