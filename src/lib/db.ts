import { IMove } from 'dataforged';
import { IConfig, ICampaign, ISGAsset, ICustomOracle } from 'components/models';
import Dexie from 'dexie';

//TODO: feat/custom-moves: how does this database work? do I need to do anything to update the database after adding moves to hear?
export class StargazerDB extends Dexie {
  config: Dexie.Table<IConfig, number>;
  campaign: Dexie.Table<ICampaign, string>;
  assets: Dexie.Table<ISGAsset, string>;
  oracles: Dexie.Table<ICustomOracle, string>;
  moves: Dexie.Table<IMove, string>;

  constructor() {
    super('StargazerDB');

    this.version(2).stores({
      config: '&id',
      campaign: '&id',
      assets: '&id',
      oracles: '&$id',
    });

    this.version(3).stores({
      moves: '&$id',
    });

    this.config = this.table('config');
    this.campaign = this.table('campaign');
    this.assets = this.table('assets');
    this.oracles = this.table('oracles');
    this.moves = this.table('moves');
  }
}

export const db = new StargazerDB();
