<template>
  <!-- //TODO: feat/custom-moves: should be able to edit custom moves -->
  <!-- //TODO: feat/custom-moves: should be able to delete custom moves -->
  <!-- //TODO: feat/custom-moves: should be able to import custom moves -->
  <!-- //TODO: feat/custom-moves: should be able to export custom moves -->
  <!-- //TODO: feat/custom-moves: custom moves should persist between sessions -->
  <!-- //TODO: feat/custom-moves: any automated testing that the custom moves should be added to? -->
  <div>
    <q-input
      class="q-my-sm"
      label="Search name or key word"
      v-model="filter"
      debounce="500"
      standout="bg-blue-grey text-white"
      :input-style="{ color: '#ECEFF4' }"
      dense
      clearable
    >
      <template v-slot:prepend>
        <q-icon name="search" />
      </template>
    </q-input>
    <div class="row justify-between q-ma-xs items-center">
      <div class="col-grow text-bold">Add Custom Move</div>
      <q-btn class="col-shrink" icon="add_circle" flat dense @click="addMove" />
    </div>
    <div v-for="(category, index) in starforged['Move Categories']" :key="index">
      <div v-for="(move, mIndex) in category.Moves" :key="mIndex">
        <div v-if="show(category.Name, move)" class="q-mb-sm">
          <move :move="move" :moveType="category.Name" />
        </div>
      </div>
    </div>
  </div>

  <q-dialog v-model="showEditor" :maximized="$q.platform.is.mobile">
    <m-editor @close="showEditor = false" :move="editorData" />
  </q-dialog>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';

import { starforged } from 'dataforged';
import { IMove } from 'dataforged';

import { NewCustomMove } from 'src/lib/moves';

import Move from 'src/components/Moves/Move.vue';
import MEditor from 'src/components/Moves/MEditor.vue';

export default defineComponent({
  name: 'Moves',
  components: { Move, MEditor },
  setup() {
    const filter = ref('');
    const showEditor = ref(false);
    const editorData = ref(<IMove>{});

    // TODO: Should open a form to create a custom move
    const addMove = () => {
      editorData.value = NewCustomMove('Custom Move');
      showEditor.value = true;
    }

    //TODO: should edit an existing custom move
    const editMove = () => {
      console.log("edit move");
    }

    const show = (category: string, move: IMove): boolean => {
      if (filter.value === '' || filter.value === null) {
        return true;
      }

      if (RegExp(filter.value, 'i').test(category)) {
        return true;
      }

      if (move.Name !== undefined) {
        if (RegExp(filter.value, 'i').test(move.Name)) {
          return true;
        }
      }

      if (move.Tags !== undefined) {
        if (RegExp(filter.value, 'i').test(move.Tags.join(', '))) {
          return true;
        }
      }

      if (move.Text !== undefined) {
        if (RegExp(filter.value, 'i').test(move.Text)) {
          return true;
        }
      }

      if (move.Source !== undefined) {
        if (RegExp(filter.value, 'i').test(move.Source.Title)) {
          return true;
        }
      }
      return false;
    };

    return {
      starforged,
      filter,
      show,
      showEditor,
      editorData,
      addMove,
      editMove,
    };
  },
});
</script>
