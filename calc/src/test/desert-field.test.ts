import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
const gen = Generations.get(9);
const p = (options = {}) => new Pokemon(gen, 'Mew', options);
const f = new Field({terrain: 'Desert'});
test('Desert boosts steam moves without grounded water penalty', () => {
  expect(calculate(gen,p(),p(),new Move(gen,'Scald'),f).rawDesc.moveBP).toBe(120);
  expect(calculate(gen,p(),p(),new Move(gen,'Surf'),f).rawDesc.moveBP).toBe(45);
});
test('Desert sandstorm damage and Earth Eater recovery', () => {
  const sand = new Field({terrain:'Desert',weather:'Sand'});
  expect(getEndOfTurn(gen,p(),p(),new Move(gen,'Tackle'),sand).damage).toBe(-42);
  expect(getEndOfTurn(gen,p(),p({ability:'Earth Eater'}),new Move(gen,'Tackle'),f).damage).toBe(21);
});
