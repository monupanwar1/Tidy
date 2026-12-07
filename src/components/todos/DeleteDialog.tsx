import { Dialog } from '@/components/common/Dialog';

type DeleteDialogProps = {
  visible: boolean;
  taskTitle: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function DeleteDialog({
  visible,
  taskTitle,
  onCancel,
  onConfirm,
}: DeleteDialogProps) {
  return (
    <Dialog
      visible={visible}
      title='Delete task?'
      message={`“${taskTitle}” will be removed from your list.`}
      cancelLabel='Cancel'
      confirmLabel='Delete'
      confirmVariant='destructive'
      onCancel={onCancel}
      onConfirm={onConfirm}
    />
  );
}
