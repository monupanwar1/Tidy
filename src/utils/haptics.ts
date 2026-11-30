import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

function runHaptic(fn: () => Promise<void>) {
  if (Platform.OS === 'web') return;
  void fn().catch(() => {});
}

export function hapticLight() {
  runHaptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light));
}

export function hapticMedium() {
  runHaptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium));
}

export function hapticSelection() {
  runHaptic(() => Haptics.selectionAsync());
}

export function hapticSuccess() {
  runHaptic(() =>
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  );
}

export function hapticWarning() {
  runHaptic(() =>
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning),
  );
}

export function hapticError() {
  runHaptic(() =>
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error),
  );
}
