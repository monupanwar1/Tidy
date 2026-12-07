import * as Clipboard from 'expo-clipboard';
import { useRouter } from 'expo-router';
import { Bell, Info, Moon, Share2 } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView, Share, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useToast } from '@/context/ToastContext';
import { EditNameDialog } from '../../components/profile/EditNameDialog';
import { ProfileAvatar } from '../../components/profile/ProfileAvatar';
import { SettingsRow } from '../../components/profile/SettingsRow';
import { useProfileData } from '../../features/profile/useProfileData';

export function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { showToast } = useToast();
  const {
    name,
    initial,
    settings,
    updateName,
    setDarkMode,
    setNotificationsEnabled,
  } = useProfileData();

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
      'Stay organized with Tidy — a calm, local-first daily planner.';
    try {
      await Share.share({
        title: 'Tidy',
        message,
      });
    } catch {
      await Clipboard.setStringAsync(message);
      showToast({ message: 'Share message copied to clipboard' });
    }
  };

  return (
    <ScrollView
      className='flex-1 bg-canvas'
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingHorizontal: 20,
        paddingBottom: 32,
        gap: 24,
      }}
    >
      <Text className='text-2xl font-bold text-ink'>Profile</Text>

      <View className='items-center gap-3'>
        <ProfileAvatar initial={initial} onEdit={openEdit} />
        <Text
          className={`text-xl font-bold ${name ? 'text-ink' : 'text-muted'}`}
        >
          {name || 'Add your name'}
        </Text>
      </View>

      <View className='overflow-hidden rounded-[20px] border border-line bg-card'>
        <SettingsRow
          kind='toggle'
          icon={Moon}
          label='Dark Mode'
          value={settings.darkMode}
          onValueChange={setDarkMode}
        />
        <SettingsRow
          kind='toggle'
          icon={Bell}
          label='Notifications'
          value={settings.notificationsEnabled}
          onValueChange={setNotificationsEnabled}
        />
        <SettingsRow
          kind='link'
          icon={Share2}
          label='Share App'
          onPress={shareApp}
        />
        <SettingsRow
          kind='link'
          icon={Info}
          label='About'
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
