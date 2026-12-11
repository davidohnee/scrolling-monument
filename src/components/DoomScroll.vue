<script setup lang="ts">
import { MONUMENTS } from "@/assets/monuments";
import { createEmotionListener } from "@/helper";
import { onMounted, ref, useTemplateRef, watch } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const monumentRefs = useTemplateRef("monumentContainer");

const emotion = createEmotionListener().emotion;
watch(emotion, () => {
  if (emotion.value == "surprised") {
    router.push("/monuments/" + selectedIndex.value);
  } else if (emotion.value == "sad") {
    if (selectedIndex.value > 0) {
      selectedIndex.value--;
    }
    // scrollIntoView();
  } else if (emotion.value == "happy") {
    if (selectedIndex.value < MONUMENTS.length - 1) {
      selectedIndex.value++;
    }
    // scrollIntoView();
  }
});

const scrollIntoView = () => {
  monumentRefs.value?.[selectedIndex.value]?.scrollIntoView();
};

onMounted(() => {
  document.querySelector("#top")?.scrollIntoView();
});

const selectedIndex = ref(0);
</script>

<template>
  <h1 id="top">Doomscrolling...</h1>
  <div class="helper">
    <div class="emotion">
      <p>☺️</p>
      <p>scroll down</p>
    </div>
    <div class="emotion">
      <p>☹️</p>
      <p>scroll up</p>
    </div>
    <div class="emotion">
      <p>😮</p>
      <p>view more</p>
    </div>
  </div>
  <div class="monuments">
    <div
      class="monument"
      v-for="(monument, i) in MONUMENTS"
      :class="{ selected: selectedIndex == i }"
      ref="monumentContainer"
    >
      <img :src="monument.img" />
      <h1>{{ monument.title }}</h1>
    </div>
  </div>
</template>
<style scoped>
.selected {
  border: 3px solid #12faab;
  border-radius: 1em;
}

.monument {
  padding: 1em;
  display: flex;
  flex-direction: row;
  gap: 2em;

  & img {
    width: 80px;
  }
}
</style>
