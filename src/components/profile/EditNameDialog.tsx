import { useState } from 'react';

import { Dialog } from '@/components/common/Dialog';
import { Input } from '@/components/common/Input';
import { MAX_NAME_LENGTH, normalizeName } from '@/features/profile/profileUtils';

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
    <Dialog
      visible
      title='Edit name'
      message='This is how the app greets you.'
      cancelLabel='Cancel'
      confirmLabel='Save'
      confirmDisabled={!valid}
      onCancel={onCancel}
      onConfirm={submit}
    >
      <Input
        value={draft}
        onChangeText={setDraft}
        onSubmitEditing={submit}
        autoFocus
        maxLength={MAX_NAME_LENGTH}
        returnKeyType='done'
        placeholder='Your name'
        accessibilityLabel='Display name'
        error={!valid && draft.length > 0 ? 'Please enter a name' : null}
      />
    </Dialog>
  );
}

type EditNameDialogProps = {
  visible: boolean;
  session: number;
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
  if (!visible) return null;

  return (
    <NameForm
      key={session}
      initialName={initialName}
      onCancel={onCancel}
      onSave={onSave}
    />
  );
}
