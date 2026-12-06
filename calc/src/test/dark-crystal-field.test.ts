import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = (ability = '') => new Pokemon(gen, 'Mew', {ability});
const f = () => new Field({terrain: 'Dark Crystal'});
const hit = (name: string, defender = p(), field = f()) => calculate(gen, p(), defender, new Move(gen, name), field);
describe('Dark Crystal Cavern v14', () => {
  test('Solar attacks fail except in sunlight', () => {
    expect(hit('Solar Beam').range()).toEqual([0, 0]);
    expect(hit('Solar Beam', p(), new Field({terrain: 'Dark Crystal', weather: 'Sun'})).range()[0]).toBeGreaterThan(0);
  });
  test('updated move bonuses', () => {
    expect(calculate(gen, p(), p(), new Move(gen, 'Dark Pulse', {useZ: true}), f()).rawDesc.moveBP).toBe(240);
    expect(hit('Prismatic Laser').rawDesc.moveBP).toBe(320);
    expect(hit('Earthquake').rawDesc.moveBP).toBe(100);
  });
  test('Nature Power and Mimicry', () => {
    expect(hit('Nature Power').damage).toEqual(hit('Dark Pulse').damage);
    expect(hit('Tackle', p('Mimicry')).defender.types).toEqual(['Dark']);
  });
  test('Shadow Shield keeps full-health protection on neutral hits', () => {
    expect(hit('Tackle', p('Shadow Shield')).range()[1]).toBeLessThan(hit('Tackle').range()[0]);
  });
  test('Prism Armor boosts defenses rather than applying an excessive final reduction', () => {
    const ratio = hit('Shadow Ball', p('Prism Armor')).range()[1] / hit('Shadow Ball').range()[1];
    expect(ratio).toBeGreaterThan(0.53); expect(ratio).toBeLessThan(0.59);
  });
});
