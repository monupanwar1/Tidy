import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import {
  Calendar,
  ChevronLeft,
  CircleDashed,
  Clock,
  FileText,
} from 'lucide-react-native';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DatePickerSheet } from '../../components/taskForm/DatePickerSheet';
import { ChipGroup } from '../../components/taskForm/ChipGroup';
import { FieldRow } from '../../components/taskForm/FieldRow';

import { useColorToken } from '../../hooks/useColorToken';
import {
  MAX_NOTES_LENGTH,
  MAX_TITLE_LENGTH,
  REMINDER_OPTIONS,
  formatDateLabel,
  formatTimeValue,
} from '../../features/tasks/taskFormUtils';
import { useTaskForm } from '../../features/tasks/useTaskForm';
import { TimePickerSheet } from '@/components/taskForm/TimePicketSheet';

function FieldLabel({ children }: { children: string }) {
  return <Text className='text-sm font-semibold text-ink'>{children}</Text>;
}

export function AddTaskScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string; date?: string }>();
  const form = useTaskForm(params);

  const ink = useColorToken('--color-ink', '#0f172a');
  const muted = useColorToken('--color-muted', '#5b6270');
  const placeholder = useColorToken('--color-placeholder', '#6b7280');
  const accent = useColorToken('--color-primary-text', '#4338ca');

  const [dateOpen, setDateOpen] = useState(false);
  const [dateSession, setDateSession] = useState(0);
  const [timeOpen, setTimeOpen] = useState(false);
  const [timeSession, setTimeSession] = useState(0);

  const goBack = () => router.back();

  const save = () => {
    if (form.submit()) goBack();
  };

  const openDate = () => {
    setDateSession((s) => s + 1);
    setDateOpen(true);
  };
  const openTime = () => {
    setTimeSession((s) => s + 1);
    setTimeOpen(true);
  };

  const reminderDisabled = form.time === null;
  const reminderKey =
    REMINDER_OPTIONS.find((o) => o.minutes === form.reminderOffset)?.key ??
    'none';

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className='flex-1 bg-canvas'
    >
      <Stack.Screen options={{ presentation: 'modal', headerShown: false }} />

      {form.notFound ? (
        <View
          className='flex-1 items-center justify-center gap-3 px-8'
          style={{ paddingTop: insets.top }}
        >
          <Text className='text-center text-xl font-extrabold text-ink'>
            Task not found
          </Text>
          <Text className='text-center text-[15px] text-muted'>
            It may have been deleted.
          </Text>
          <Pressable
            accessibilityRole='button'
            onPress={goBack}
            className='mt-2 min-h-12 items-center justify-center rounded-xl bg-primary px-6 active:opacity-80'
          >
            <Text className='text-[15px] font-bold text-white'>Go back</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <ScrollView
            keyboardShouldPersistTaps='handled'
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingTop: insets.top + 12,
              paddingHorizontal: 20,
              paddingBottom: 24,
              gap: 18,
            }}
          >
            <View className='flex-row items-center gap-3'>
              <Pressable
                accessibilityRole='button'
                accessibilityLabel='Cancel and go back'
                onPress={goBack}
                className='h-11 w-11 items-center justify-center rounded-full active:opacity-60'
              >
                <ChevronLeft size={26} color={ink} />
              </Pressable>
              <Text
                accessibilityRole='header'
                className='text-xl font-extrabold text-ink'
              >
                {form.isEditing ? 'Edit Task' : 'Add Task'}
              </Text>
            </View>

            <View className='gap-1.5'>
              <View
                className={`min-h-14 flex-row items-center gap-3 rounded-xl border bg-card px-3.5 ${
                  form.titleError ? 'border-danger-text' : 'border-line'
                }`}
              >
                <CircleDashed size={22} color={accent} />
                <TextInput
                  value={form.title}
                  onChangeText={form.changeTitle}
                  onSubmitEditing={save}
                  autoFocus={!form.isEditing}
                  maxLength={MAX_TITLE_LENGTH}
                  returnKeyType='done'
                  placeholder='Task title...'
                  placeholderTextColor={placeholder}
                  accessibilityLabel='Task title'
                  className='flex-1 py-3 text-base text-ink'
                />
              </View>
              {form.titleError ? (
                <Text
                  accessibilityLiveRegion='polite'
                  className='text-xs text-danger-text'
                >
                  {form.titleError}
                </Text>
              ) : null}
            </View>

            <View className='min-h-[104px] flex-row gap-3 rounded-xl border border-line bg-card px-3.5 pt-3.5'>
              <FileText size={20} color={accent} />
              <TextInput
                value={form.notes}
                onChangeText={form.setNotes}
                maxLength={MAX_NOTES_LENGTH}
                multiline
                textAlignVertical='top'
                placeholder='Add notes (optional)...'
                placeholderTextColor={placeholder}
                accessibilityLabel='Notes'
                className='flex-1 pb-3 text-[15px] text-ink'
              />
            </View>

            <View className='gap-2'>
              <FieldLabel>Category</FieldLabel>
              <ChipGroup
                options={form.categories.map((c) => ({
                  key: c.id,
                  label: c.name,
                }))}
                value={form.categoryId}
                onChange={(key) =>
                  form.setCategoryId(key === form.categoryId ? undefined : key)
                }
              />
            </View>

            <View className='gap-2'>
              <FieldLabel>Date</FieldLabel>
              <FieldRow
                icon={Calendar}
                label='Date'
                value={form.dateKey ? formatDateLabel(form.dateKey) : 'No date'}
                isPlaceholder={!form.dateKey}
                onPress={openDate}
              />
            </View>

            <View className='gap-2'>
              <FieldLabel>Time</FieldLabel>
              <FieldRow
                icon={Clock}
                label='Time'
                value={form.time ? formatTimeValue(form.time) : 'No time'}
                isPlaceholder={!form.time}
                onPress={openTime}
              />
            </View>

            <View className='gap-2'>
              <FieldLabel>Reminder</FieldLabel>
              <ChipGroup
                options={REMINDER_OPTIONS.map((o) => ({
                  key: o.key,
                  label: o.label,
                }))}
                value={reminderKey}
                disabled={reminderDisabled}
                onChange={(key) =>
                  form.setReminderOffset(
                    REMINDER_OPTIONS.find((o) => o.key === key)?.minutes ??
                      null,
                  )
                }
              />
              {reminderDisabled ? (
                <Text className='text-xs' style={{ color: muted }}>
                  Choose a time to set a reminder.
                </Text>
              ) : null}
            </View>
          </ScrollView>

          <View
            className='border-t border-line bg-canvas px-5 pt-3'
            style={{ paddingBottom: insets.bottom + 12 }}
          >
            <Pressable
              accessibilityRole='button'
              onPress={save}
              className='min-h-[52px] items-center justify-center rounded-2xl bg-primary active:opacity-80'
            >
              <Text className='text-base font-bold text-white'>
                {form.isEditing ? 'Save changes' : 'Add Task'}
              </Text>
            </Pressable>
          </View>

          <DatePickerSheet
            visible={dateOpen}
            session={dateSession}
            value={form.dateKey}
            onSelect={(key) => {
              form.setDateKey(key);
              setDateOpen(false);
            }}
            onClear={() => {
              form.clearDate();
              setDateOpen(false);
            }}
            onClose={() => setDateOpen(false)}
          />
          <TimePickerSheet
            visible={timeOpen}
            session={timeSession}
            value={form.time}
            onSet={(t) => {
              form.chooseTime(t);
              setTimeOpen(false);
            }}
            onClear={() => {
              form.clearTime();
              setTimeOpen(false);
            }}
            onClose={() => setTimeOpen(false)}
          />
        </>
      )}
    </KeyboardAvoidingView>
  );
}
