import { defineStore } from 'pinia';
import { IMove } from 'dataforged';

import { db } from 'src/lib/db';
// import { stripTags, now } from 'src/lib/util';

//TODO: feat/custom-moves: this is used to strip tags from user generated content (see oracle store). This should probably be done for the name, category, and text for best secure pactice.
const strip = (moves: IMove[]): IMove[] => {
  moves.forEach((o, i) => {
    console.log(o);
    console.log(i);
  });

  return moves;
};

export const useMoves = defineStore({
  id: 'moves',

  state() {
    return {
      data: <IMove[]>[],
    };
  },

  actions: {
    //TODO: feat/custom-moves: where will the populate store action be called?
    async populateStore() {
      await db.moves.count(); // This is a hack that pokes the db after a data load
      if ((await db.moves.count()) > 0) {
        try {
          const moves = await db.moves.toArray();
          this.data = strip(moves);
        } catch (err) {
          console.log(err);
        }
      }
    },

    async save(move: IMove) {
      //TODO: feat/custom-moves: make sure to strip tags from user gen content

      const storeCopy = JSON.parse(JSON.stringify(move)) as IMove;
      //FIX: feat/custom-moves: {name: NotFoundError, message: IDBDatabase.transation: 'moves' is not a known object store name}
      await db.moves.put(storeCopy).catch((err) => console.error(err));

      //repopulate the store
      await this.populateStore();
    },

    //TODO: feat/custom-moves: delete action

    //TODO: feat/custom-moves: exportData action

    //TODO: feat/custom-moves: loadData action
  },
});
