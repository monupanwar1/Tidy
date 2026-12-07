import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Calendar, Clock } from 'lucide-react-native';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/common/Button';
import { Dialog } from '@/components/common/Dialog';
import { Input } from '@/components/common/Input';
import { ChipGroup } from '@/components/taskForm/ChipGroup';
import { DatePickerSheet } from '@/components/taskForm/DatePickerSheet';
import { FieldRow } from '@/components/taskForm/FieldRow';
import { TimePickerSheet } from '@/components/taskForm/TimePicketSheet';
import { DeleteDialog } from '@/components/todos/DeleteDialog';
import {
  MAX_NOTES_LENGTH,
  MAX_TITLE_LENGTH,
  REMINDER_OPTIONS,
  formatDateLabel,
  formatTimeValue,
} from '@/features/tasks/taskFormUtils';
import { useTaskForm } from '@/features/tasks/useTaskForm';
import { useColorToken } from '@/hooks/useColorToken';
import { hapticLight } from '@/utils/haptics';

function FieldLabel({ children }: { children: string }) {
  return <Text className='text-sm font-semibold text-ink'>{children}</Text>;
}

export function AddTaskScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string; date?: string }>();
  const form = useTaskForm(params);

  const placeholder = useColorToken('--color-placeholder', '#9994AA');

  const [dateOpen, setDateOpen] = useState(false);
  const [dateSession, setDateSession] = useState(0);
  const [timeOpen, setTimeOpen] = useState(false);
  const [timeSession, setTimeSession] = useState(0);
  const [notesFocused, setNotesFocused] = useState(false);
  const [discardOpen, setDiscardOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const goBack = () => router.back();

  const requestClose = () => {
    hapticLight();
    if (form.hasChanges) {
      setDiscardOpen(true);
    } else {
      goBack();
    }
  };

  const save = () => {
    if (form.submit()) goBack();
  };

  const confirmDelete = () => {
    setDeleteOpen(false);
    form.remove();
    goBack();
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
      className='flex-1 justify-end'
    >
      <Stack.Screen
        options={{
          presentation: 'transparentModal',
          animation: 'fade',
          headerShown: false,
        }}
      />

      <Pressable
        accessibilityLabel='Close'
        onPress={requestClose}
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: 'rgba(15, 23, 42, 0.45)' },
        ]}
      />

      {form.notFound ? (
        <View
          className='gap-4 rounded-t-[24px] border-t border-line bg-card px-6 pt-5'
          style={{ paddingBottom: Math.max(insets.bottom, 20) + 8 }}
        >
          <View className='h-1 w-10 self-center rounded-full bg-line' />
          <Text className='text-center text-lg font-bold text-ink'>
            Task not found
          </Text>
          <Text className='text-center text-sm text-muted'>
            It may have been deleted.
          </Text>
          <Button label='Go back' onPress={goBack} fullWidth />
        </View>
      ) : (
        <View
          className='max-h-[92%] rounded-t-[24px] border-t border-line bg-card pt-3'
          style={{ paddingBottom: Math.max(insets.bottom, 16) }}
        >
          <View className='mb-2 h-1 w-10 self-center rounded-full bg-line' />

          {/* Header: Cancel on left, title centered */}
          <View className='flex-row items-center justify-between border-b border-line px-4 pb-3'>
            <Pressable
              accessibilityRole='button'
              onPress={requestClose}
              hitSlop={10}
              className='min-h-10 min-w-[64px] justify-center active:opacity-70'
            >
              <Text className='text-[15px] font-semibold text-primary-text'>
                Cancel
              </Text>
            </Pressable>

            <Text
              accessibilityRole='header'
              className='text-[17px] font-bold text-ink'
            >
              {form.isEditing ? 'Edit task' : 'New task'}
            </Text>

            <View className='min-w-[64px]' />
          </View>

          <ScrollView
            keyboardShouldPersistTaps='handled'
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingTop: 18,
              paddingBottom: 20,
              gap: 18,
            }}
          >
            {/* Title field */}
            <Input
              value={form.title}
              onChangeText={form.changeTitle}
              onSubmitEditing={save}
              autoFocus={!form.isEditing}
              maxLength={MAX_TITLE_LENGTH}
              returnKeyType='done'
              placeholder='Task title'
              accessibilityLabel='Task title'
              error={form.titleError}
            />

            {/* Category */}
            <View className='gap-2'>
              <FieldLabel>Category</FieldLabel>
              <ChipGroup
                horizontal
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

            {/* Date & Time */}
            <View className='gap-2.5'>
              <FieldRow
                icon={Calendar}
                label='Date'
                value={form.dateKey ? formatDateLabel(form.dateKey) : 'No date'}
                isPlaceholder={!form.dateKey}
                onPress={openDate}
              />
              <FieldRow
                icon={Clock}
                label='Time'
                value={form.time ? formatTimeValue(form.time) : 'No time'}
                isPlaceholder={!form.time}
                onPress={openTime}
              />
            </View>

            {/* Reminder */}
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
                <Text className='text-xs text-muted'>
                  Set a time to add a reminder
                </Text>
              ) : null}
            </View>

            {/* Notes: one line until tapped, then grows */}
            <View
              className={`rounded-[14px] border bg-card px-3.5 py-2.5 ${
                notesFocused ? 'border-primary' : 'border-line'
              }`}
            >
              <TextInput
                value={form.notes}
                onChangeText={form.setNotes}
                onFocus={() => setNotesFocused(true)}
                onBlur={() => setNotesFocused(false)}
                maxLength={MAX_NOTES_LENGTH}
                multiline
                placeholder='Notes (optional)'
                placeholderTextColor={placeholder}
                accessibilityLabel='Notes'
                className={`text-[15px] text-ink ${
                  notesFocused || form.notes.length > 0
                    ? 'min-h-[84px]'
                    : 'min-h-[32px]'
                }`}
                textAlignVertical='top'
              />
            </View>

            {/* Primary CTA & Edit-mode Delete */}
            <View className='gap-2 pt-1'>
              <Button
                label={form.isEditing ? 'Save changes' : 'Add task'}
                variant='primary'
                onPress={save}
                fullWidth
              />
              {form.isEditing ? (
                <Pressable
                  accessibilityRole='button'
                  onPress={() => {
                    hapticLight();
                    setDeleteOpen(true);
                  }}
                  className='min-h-11 items-center justify-center active:opacity-70'
                >
                  <Text className='text-[15px] font-semibold text-danger-text'>
                    Delete task
                  </Text>
                </Pressable>
              ) : null}
            </View>
          </ScrollView>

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

          <Dialog
            visible={discardOpen}
            title='Discard changes?'
            message='Your unsaved edits will be lost.'
            cancelLabel='Keep editing'
            confirmLabel='Discard'
            confirmVariant='destructive'
            onCancel={() => setDiscardOpen(false)}
            onConfirm={() => {
              setDiscardOpen(false);
              goBack();
            }}
          />

          <DeleteDialog
            visible={deleteOpen}
            taskTitle={form.title}
            onCancel={() => setDeleteOpen(false)}
            onConfirm={confirmDelete}
          />
        </View>
      )}
    </KeyboardAvoidingView>
  );
}
