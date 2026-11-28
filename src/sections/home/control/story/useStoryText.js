import { useMemo } from 'react'
import { dayName, fill, localSlot, useHomeText } from '@/content/i18n/home'
import { beats, slots } from './beats'

/**
 * The story's words in the current language (home text → story), merged with the beat data:
 * beats carry their times plus label, title, text and detail; days and slots are localised.
 */
export function useStoryText() {
  const home = useHomeText()
  return useMemo(() => {
    const story = home.story
    const localSlots = slots.map((slot) => localSlot(home, slot))
    return {
      ...story,
      slots: localSlots,
      day: (key) => dayName(home, key),
      beats: beats.map((beat, i) => {
        const words = story.beats[i]
        return {
          ...beat,
          ...words,
          day: dayName(home, beat.day),
          detail: words.detail && fill(words.detail, { slots: localSlots.join(', ') }),
        }
      }),
    }
  }, [home])
}
