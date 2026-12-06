import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getHazards} from '../desc';
const gen = Generations.get(9);
const p = (options = {}) => new Pokemon(gen, 'Mew', options);
const f = new Field({terrain: 'Rocky'});
test('Rocky Defense grants Bulletproof except against Hotshot', () => {
  expect(calculate(gen,p(),p({boosts:{def:1}}),new Move(gen,'Aura Sphere'),f).range()[1]).toBe(0);
  expect(calculate(gen,p({ability:'Hotshot'}),p({boosts:{def:1}}),new Move(gen,'Aura Sphere'),f).range()[1]).toBeGreaterThan(0);
});
test('Rocky enhanced Stealth Rock', () => {
  const field = new Field({terrain:'Rocky', defenderSide:{isSR:true}});
  expect(getHazards(gen,p(),field.defenderSide,field).damage).toBe(84);
});
