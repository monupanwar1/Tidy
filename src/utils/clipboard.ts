import * as Clipboard from 'expo-clipboard';

export async function copyText(text: string): Promise<void> {
  try {
    await Clipboard.setStringAsync(text);
  } catch (error) {
    console.error('Failed to copy:', error);
    throw error;
  }
}
