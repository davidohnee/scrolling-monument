import { ref } from "vue";

export const createEmotionListener = () => {
  const emotion = ref<string | null>(null);

  document.addEventListener("emotionChanged", (evt: any) => {
    console.log('Custom event "startProcess" has been triggered!', evt.detail);
    emotion.value = evt.detail.newEmotion;
  });

  return {
    emotion,
  };
};
