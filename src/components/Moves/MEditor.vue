<template>
    <q-card>
      <q-card-section class="row full-width items-baseline">
        <div>Hello Custom Component</div>
      </q-card-section>
    </q-card>
</template>

<script lang="ts">
import { computed, defineComponent, PropType, ref, watch } from 'vue';

import { IMove } from "dataforged";

export default defineComponent({
  name: 'MEditor',
  props: {
    move: {
      type: Object as PropType<IMove>,
      required: true,
    },
  },
  emits: ['close'],
  setup(props, { emit }) {
    return {};
  },
});
</script>
