<script setup lang="ts">
import { MONUMENTS } from "@/assets/monuments";
import StarRating from "@/components/StarRating.vue";
import { createEmotionListener } from "@/helper";
import { onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const emotion = createEmotionListener().emotion;

const rating = ref<number | null>(3);

const thisMonument = MONUMENTS[Number.parseInt(String(route.params.id!))]!;

watch(emotion, () => {
  if (emotion.value == "surprised") {
    router.push("/");
  } else if (emotion.value == "happy") {
    rating.value = 5;
  } else if (emotion.value == "sad") {
    rating.value = 0;
  }
});

onMounted(() => {
  document.querySelector("helper")?.scrollIntoView();
});

watch(rating, () => {
  document.querySelector("helper")?.scrollIntoView();
});
</script>
<template>
  <div>
    <div class="helper">
      <div class="emotion">
        <p>☺️</p>
        <p>Like</p>
      </div>
      <div class="emotion">
        <p>☹️</p>
        <p>Dislike</p>
      </div>
      <div class="emotion">
        <p>😮</p>
        <p>Go back</p>
      </div>
    </div>
    <h1>{{ thisMonument.title }}</h1>
    <StarRating :modelValue="rating || 0" />
    <p>{{ thisMonument.description }}</p>
    <img :src="thisMonument.img" />
  </div>
</template>
