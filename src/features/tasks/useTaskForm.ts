import { useState } from 'react';

import { useAppData } from '../../context/AppDataContext';
import { hapticError, hapticSuccess } from '../../utils/haptics';
import { toDateKey } from '../../utils/todoDateUtils';
import {
  buildDueAt,
  buildReminderAt,
  isValidDateKey,
  readDue,
  readReminderOffset,
  validateTitle,
  type TimeValue,
} from './taskFormUtils';

type Params = { id?: string; date?: string };

/** Form state and saving for the Add Task / Edit Task screen. */
export function useTaskForm(params: Params) {
  const { data, addTask, updateTask, deleteTask } = useAppData();

  const editing = params.id ? (data.tasks.find((t) => t.id === params.id) ?? null) : null;
  const notFound = Boolean(params.id) && !editing;

  const initialDue = editing
    ? readDue(editing)
    : {
        dateKey: isValidDateKey(params.date) ? params.date : toDateKey(new Date()),
        time: null as TimeValue | null,
      };

  const [title, setTitle] = useState(editing?.title ?? '');
  const [notes, setNotes] = useState(editing?.notes ?? '');
  const [categoryId, setCategoryId] = useState<string | undefined>(editing?.categoryId);
  const [dateKey, setDateKey] = useState<string | null>(initialDue.dateKey);
  const [time, setTime] = useState<TimeValue | null>(initialDue.time);
  const [reminderOffset, setReminderOffset] = useState<number | null>(
    editing ? readReminderOffset(editing) : null,
  );
  const [titleError, setTitleError] = useState<string | null>(null);

  const changeTitle = (value: string) => {
    setTitle(value);
    if (titleError) setTitleError(null);
  };

  /** Choosing a time with no date uses today. */
  const chooseTime = (value: TimeValue) => {
    setTime(value);
    if (!dateKey) setDateKey(toDateKey(new Date()));
  };

  const clearTime = () => {
    setTime(null);
    setReminderOffset(null); // a reminder needs a time
  };

  const clearDate = () => {
    setDateKey(null);
    clearTime();
  };

  /** Returns true when saved. Shows the error and returns false when the title is invalid. */
  const submit = (): boolean => {
    const error = validateTitle(title);
    if (error) {
      hapticError();
      setTitleError(error);
      return false;
    }
    const dueAt = buildDueAt(dateKey, time);
    const fields = {
      title: title.trim(),
      notes: notes.trim() || undefined,
      categoryId,
      dueAt,
      reminderAt: buildReminderAt(dueAt, time !== null, reminderOffset),
    };
    if (editing) updateTask(editing.id, fields);
    else addTask(fields);
    hapticSuccess();
    return true;
  };

  const hasChanges = editing
    ? title !== editing.title ||
      notes !== (editing.notes ?? '') ||
      categoryId !== editing.categoryId ||
      dateKey !== initialDue.dateKey ||
      time?.hour !== initialDue.time?.hour ||
      time?.minute !== initialDue.time?.minute ||
      reminderOffset !== readReminderOffset(editing)
    : title.trim().length > 0 ||
      notes.trim().length > 0 ||
      categoryId !== undefined ||
      time !== null ||
      reminderOffset !== null ||
      dateKey !== initialDue.dateKey;

  const remove = () => {
    if (editing) deleteTask(editing.id);
  };

  return {
    isEditing: Boolean(editing),
    notFound,
    hasChanges,
    categories: data.categories,
    title,
    notes,
    categoryId,
    dateKey,
    time,
    reminderOffset,
    titleError,
    changeTitle,
    setNotes,
    setCategoryId,
    setDateKey,
    chooseTime,
    clearTime,
    clearDate,
    setReminderOffset,
    submit,
    remove,
  };
}