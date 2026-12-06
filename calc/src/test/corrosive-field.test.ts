import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn, getHazards} from '../desc';
const gen = Generations.get(9);
const p = (options = {}) => new Pokemon(gen, 'Mew', options);
const f = new Field({terrain: 'Corrosive'});
test('Corrosive doubles Snap Trap and buffs Apple Acid', () => {
  expect(calculate(gen,p(),p(),new Move(gen,'Snap Trap'),f).rawDesc.moveBP).toBe(70);
  expect(calculate(gen,p(),p(),new Move(gen,'Apple Acid'),f).rawDesc.moveBP).toBe(120);
});
test('Corrosive entry and sleeping damage honor immunities', () => {
  expect(getHazards(gen,p(),f.defenderSide,f).damage).toBe(85);
  expect(getHazards(gen,p({ability:'Pastel Veil'}),f.defenderSide,f).damage).toBe(0);
  expect(getEndOfTurn(gen,p(),p({status:'slp',ability:'Grass Pelt'}),new Move(gen,'Tackle'),f).damage).toBe(-63);
  expect(getEndOfTurn(gen,p(),p({ability:'Poison Heal',status:'psn'}),new Move(gen,'Tackle'),f).damage).toBe(21);
});
