<script setup lang="ts">
import { withBase } from 'vitepress'
// 一张截图，深浅主题各一份：浅色 /images/<name>.webp，深色 /images/<name>-dark.webp
const props = defineProps<{ name: string; alt: string; lightOnly?: boolean }>()
// 布尔属性不写时是 false，所以用「只有浅色」表达没有深色版
</script>

<template>
  <figure class="shot">
    <img :class="{ 'shot-light': !props.lightOnly }" :src="withBase(`/images/${props.name}.webp`)" :alt="props.alt" loading="lazy" />
    <img v-if="!props.lightOnly" class="shot-dark" :src="withBase(`/images/${props.name}-dark.webp`)" :alt="props.alt" loading="lazy" />
    <figcaption>{{ props.alt }}</figcaption>
  </figure>
</template>
