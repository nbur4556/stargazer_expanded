<template>
    <q-card>
      <q-card-section class="row full-width items-baseline">
        <q-input class="col-xs-12 col-md-6" label="Name" v-model="data.Name" />
        <q-input class="col-xs-12 col-md-6" label="Category" v-model="data.Category" />
      </q-card-section>

      <q-card-section>
        <q-input class="row q-ml-sm" label="Text" type="textarea" v-model="data.Text" />
      </q-card-section>

      <q-card-actions class="justify-between row">
        <div class="col-shrink">
          <q-btn label="Delete" flat class="self-start" color="warning" @click="del" v-if="isExistingOracle" />
        </div>
        <div class="col-shrink">
          <q-btn
            label="Save"
            flat
            color="positive"
            @click="
              save();
              $emit('close');
            "
          />
          <q-btn label="Close" flat color="negative" @click="$emit('close')" />
        </div>
      </q-card-actions>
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
  emits: ['close'],
  setup(props, { emit }) {
    const data = ref(props.move);

    //TODO: feat/custom-moves: save functionality
    // const save = () => moves.save(data.value);

    //TODO: feat/custom-moves: delete functionality

    return {data};
    //TODO: feat/custom-moves: save functionality
    // return {data, save};
  },
});
</script>
