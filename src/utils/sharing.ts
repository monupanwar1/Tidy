import { Share } from 'react-native';

export async function shareText(message: string, title = 'My Daily Schedule') {
  try {
    await Share.share({
      message,
      title,
    });
  } catch (error) {
    console.error('Failed to share:', error);
    throw error;
  }
}
