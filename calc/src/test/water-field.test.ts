import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn, getHazards} from '../desc';
const gen = Generations.get(9);
const p = () => new Pokemon(gen, 'Mew');
const f = () => new Field({terrain: 'Water'});
const hit = (name: string) => calculate(gen, p(), p(), new Move(gen, name), f());
describe('Water Surface', () => {
  test('Surf receives the v14 current bonus', () => expect(hit('Surf').rawDesc.moveBP).toBe(162));
  test('Ground moves fail', () => expect(hit('Earthquake').range()).toEqual([0, 0]));
  test('Nature Power invokes Whirlpool', () => expect(hit('Nature Power').damage).toEqual(hit('Whirlpool').damage));
  test('Wave Crash recoil is 25%', () => expect(hit('Wave Crash').move.recoil).toEqual([1, 4]));
  test('Spikes sink and Water Absorb heals', () => {
    const field = f(); field.defenderSide.spikes = 3;
    expect(getHazards(gen, p(), field.defenderSide, field).damage).toBe(0);
    expect(getEndOfTurn(gen, p(), new Pokemon(gen, 'Mew', {ability: 'Water Absorb'}), new Move(gen, 'Tackle'), field).damage).toBe(21);
  });
});
