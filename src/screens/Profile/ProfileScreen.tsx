import * as Clipboard from 'expo-clipboard';
import { useRouter } from 'expo-router';
import { Bell, Info, Moon, Share2 } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, ScrollView, Share, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EditNameDialog } from '../../components/profile/EditNameDialog';
import { ProfileAvatar } from '../../components/profile/ProfileAvatar';
import { SettingsRow } from '../../components/profile/SettingsRow';
import { useProfileData } from '../../features/profile/useProfileData';

export function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { name, initial, settings, updateName, setDarkMode, setNotificationsEnabled } =
    useProfileData();

  const [editing, setEditing] = useState(false);
  const [session, setSession] = useState(0);

  const openEdit = () => {
    setSession((s) => s + 1);
    setEditing(true);
  };

  const saveName = (next: string) => {
    if (updateName(next)) setEditing(false);
  };

  const shareApp = async () => {
    const message =
      'Stay productive with Todo App! Track your daily tasks, streaks, and progress.';
    try {
      await Share.share({
        title: 'Todo App',
        message,
      });
    } catch {
      await Clipboard.setStringAsync(message);
      Alert.alert('Copied to clipboard', 'Share message copied to your clipboard.');
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-canvas"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingHorizontal: 20,
        paddingBottom: 32,
        gap: 24,
      }}
    >
      <Text className="text-[28px] font-extrabold text-ink">Profile</Text>

      <View className="items-center gap-1.5">
        <ProfileAvatar initial={initial} onEdit={openEdit} />
        {/* No name yet (first run): show a prompt instead of an empty line */}
        <Text className={`mt-2 text-[22px] font-extrabold ${name ? 'text-ink' : 'text-muted'}`}>
          {name || 'Add your name'}
        </Text>
        <Text className="text-sm text-muted">Let’s stay productive!</Text>
      </View>

      <View className="overflow-hidden rounded-[20px] border border-line bg-card">
        <SettingsRow
          kind="toggle"
          icon={Moon}
          label="Dark Mode"
          value={settings.darkMode}
          onValueChange={setDarkMode}
        />
        <SettingsRow
          kind="toggle"
          icon={Bell}
          label="Notifications"
          value={settings.notificationsEnabled}
          onValueChange={setNotificationsEnabled}
        />
        <SettingsRow kind="link" icon={Share2} label="Share App" onPress={shareApp} />
        <SettingsRow
          kind="link"
          icon={Info}
          label="About App"
          isLast
          onPress={() => router.push('/about')}
        />
      </View>

      <EditNameDialog
        visible={editing}
        session={session}
        initialName={name}
        onCancel={() => setEditing(false)}
        onSave={saveName}
      />
    </ScrollView>
  );
}
