import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn, getHazards} from '../desc';
const gen = Generations.get(9);
const p = (options = {}) => new Pokemon(gen, 'Mew', options);
const field = new Field({terrain:'Superheated'});
test('Volcanic Top Nature Power uses HP-scaled Eruption', () => {
  const attacker = p({curHP:100});
  expect(calculate(gen,attacker,p(),new Move(gen,'Nature Power'),field).range()).toEqual(
    calculate(gen,attacker,p(),new Move(gen,'Eruption'),field).range());
});
test('Volcanic Top Rock attacks inherit Fire immunity', () => {
  expect(calculate(gen,p(),p({ability:'Flash Fire'}),new Move(gen,'Rock Slide'),field).range()[1]).toBe(0);
});
test('Volcanic Top clears Snow and Hail', () => {
  const result = calculate(gen,p(),p(),new Move(gen,'Ice Beam'),new Field({terrain:'Superheated',weather:'Snow'}));
  expect(result.field.weather).toBeUndefined();
});
test('eruption accounts for Thick Fat, Tar Shot, and guard protection', () => {
  const move = new Move(gen,'Earthquake');
  expect(getEndOfTurn(gen,p(),p(),move,field).damage).toBe(-42);
  expect(getEndOfTurn(gen,p(),p({ability:'Thick Fat'}),move,field).damage).toBe(-21);
  expect(getEndOfTurn(gen,p(),p(),move,new Field({terrain:'Superheated',defenderSide:{isTarShot:true}})).damage).toBe(-85);
  expect(getEndOfTurn(gen,p(),p(),move,new Field({terrain:'Superheated',defenderSide:{isEruptionProtected:true}})).damage).toBe(0);
});
test('Volcanic Top Stealth Rock uses Fire effectiveness', () => {
  const defender = new Pokemon(gen,'Scizor');
  expect(getHazards(gen,defender,{isSR:true} as any,field).damage).toBe(Math.floor(defender.maxHP()/2));
});
