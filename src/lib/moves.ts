import { IMove, IDisplayWithTitle, IMoveTrigger, ISource } from 'dataforged';
import { uid } from 'quasar';

export const NewCustomMove = (name: string): IMove => {
  console.log(name);
  return {
    $id: 'Stargazer/Moves/Custom/' + uid(),
    Name: name,
    //TODO: feat/custom-moves: not all custom moves will be a session move
    Category: 'Session',
    //TODO: feat/custom-moves: what does this do?
    Trigger: <IMoveTrigger>{},
    //TODO: feat/custom-moves: what does this do?
    Display: <IDisplayWithTitle>{},
    //TODO: feat/custom-moves: will need to be able to import text
    Text: 'test',
    //TODO: feat/custom-moves: what does this do?
    Source: <ISource>{},
    //TODO: feat/custom-moves: what does this do?
    Optional: true,
  };
};
