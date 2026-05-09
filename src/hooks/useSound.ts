import { useCallback, useRef, useEffect } from 'react';
import { Audio } from 'expo-av';
import { useGameStore } from '../store/useGameStore';

export type SoundName =
  | 'quest_complete'
  | 'level_up'
  | 'sub_quest'
  | 'boss_intro'
  | 'boss_defeat'
  | 'button_press'
  | 'notification'
  | 'rank_up';

const SOUND_FILES: Record<SoundName, any> = {
  sub_quest: require('../../assets/sounds/sub_quest.wav'),
  quest_complete: require('../../assets/sounds/quest_complete.wav'),
  level_up: require('../../assets/sounds/level_up.wav'),
  boss_intro: require('../../assets/sounds/boss_intro.wav'),
  boss_defeat: require('../../assets/sounds/boss_defeat.wav'),
  button_press: require('../../assets/sounds/button_press.wav'),
  notification: require('../../assets/sounds/notification.wav'),
  rank_up: require('../../assets/sounds/rank_up.wav'),
};

export function useSound() {
  const soundEnabled = useGameStore(s => s.settings.soundEnabled);
  const soundRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: false,
    }).catch(() => {});

    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync().catch(() => {});
      }
    };
  }, []);

  const playSound = useCallback(async (name: SoundName) => {
    if (!soundEnabled) return;

    try {
      // Unload previous
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }

      const { sound } = await Audio.Sound.createAsync(SOUND_FILES[name], {
        shouldPlay: true,
        volume: 0.7,
      });
      soundRef.current = sound;

      // Auto-cleanup when done
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync().catch(() => {});
          if (soundRef.current === sound) {
            soundRef.current = null;
          }
        }
      });
    } catch {
      // Silently fail — sound is non-critical
    }
  }, [soundEnabled]);

  return { playSound };
}
