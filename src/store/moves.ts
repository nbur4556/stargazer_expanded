import { defineStore } from 'pinia';
import { IMove } from 'dataforged';

export const useMoves = defineStore({
  id: 'moves',

  state() {
    return {
      data: <IMove[]>[],
    };
  },

  actions: {
    //TODO: feat/custom-moves: populateStore action
    //TODO: feat/custom-moves: save action
    //TODO: feat/custom-moves: delete action
    //TODO: feat/custom-moves: exportData action
    //TODO: feat/custom-moves: loadData action
  },
});
