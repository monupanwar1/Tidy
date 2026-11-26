import { MAX_NAME_LENGTH, normalizeName } from '@/features/profile/profileUtils';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';



type NameFormProps = {
  initialName: string;
  onCancel: () => void;
  onSave: (name: string) => void;
};

function NameForm({ initialName, onCancel, onSave }: NameFormProps) {
  const [draft, setDraft] = useState(initialName);
  const valid = normalizeName(draft).length > 0;
  const submit = () => {
    if (valid) onSave(draft);
  };

  return (
    <View
      accessibilityViewIsModal
      className='w-full max-w-sm gap-4 rounded-3xl bg-card p-6'
    >
      <View className='gap-1.5'>
        <Text className='text-xl font-extrabold text-ink'>Edit your name</Text>
        <Text className='text-sm text-muted'>
          This is how the app greets you.
        </Text>
      </View>

      <View className='gap-1.5'>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={submit}
          autoFocus
          maxLength={MAX_NAME_LENGTH}
          returnKeyType='done'
          placeholder='Your name'
          placeholderTextColor='#6b7280'
          accessibilityLabel='Display name'
          className='h-12 rounded-xl border border-line bg-canvas px-3.5 text-base text-ink'
        />
        {!valid ? (
          <Text className='text-xs text-danger'>Please enter a name.</Text>
        ) : null}
      </View>

      <View className='flex-row gap-3'>
        <Pressable
          accessibilityRole='button'
          onPress={onCancel}
          className='min-h-12 flex-1 items-center justify-center rounded-xl border border-line bg-canvas active:opacity-70'
        >
          <Text className='text-[15px] font-bold text-ink'>Cancel</Text>
        </Pressable>
        <Pressable
          accessibilityRole='button'
          accessibilityState={{ disabled: !valid }}
          disabled={!valid}
          onPress={submit}
          className={`min-h-12 flex-1 items-center justify-center rounded-xl bg-primary active:opacity-80 ${
            valid ? '' : 'opacity-40'
          }`}
        >
          <Text className='text-[15px] font-bold text-white'>Save</Text>
        </Pressable>
      </View>
    </View>
  );
}

type EditNameDialogProps = {
  visible: boolean;
  session: number; // changes every time the dialog opens, so the field starts from the saved name
  initialName: string;
  onCancel: () => void;
  onSave: (name: string) => void;
};

export function EditNameDialog({
  visible,
  session,
  initialName,
  onCancel,
  onSave,
}: EditNameDialogProps) {
  return (
    <Modal
      transparent
      statusBarTranslucent
      animationType='fade'
      visible={visible}
      onRequestClose={onCancel}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className='flex-1 items-center justify-center px-8'
      >
        <Pressable
          accessibilityLabel='Dismiss'
          onPress={onCancel}
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: 'rgba(15, 23, 42, 0.5)' },
          ]}
        />
        <NameForm
          key={session}
          initialName={initialName}
          onCancel={onCancel}
          onSave={onSave}
        />
      </KeyboardAvoidingView>
    </Modal>
  );
}
