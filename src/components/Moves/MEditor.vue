<template>
    <q-card>
      <q-card-section class="row full-width items-baseline">
        <q-input label="Name" v-model="data.Name" />
      </q-card-section>
    </q-card>
</template>

<script lang="ts">
import { computed, defineComponent, PropType, ref, watch } from 'vue';

import { IMove } from 'dataforged';

export default defineComponent({
  name: 'MEditor',
  props: {
    move: {
      type: Object as PropType<IMove>,
      required: true,
    },
  },
  setup(props) {
    const data = ref(props.move);
    console.log(props.move);
    console.log(data);

    return {data};
  },
});
</script>
