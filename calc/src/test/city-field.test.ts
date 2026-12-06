import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = (type: any = 'Normal', ability = '') => new Pokemon(gen, 'Mew', {ability, overrides: {types: [type]}});
const hit = (name: string, d = p(), a = p()) => calculate(gen, a, d, new Move(gen, name), new Field({terrain: 'City'}));
describe('City', () => {
  test('First Impression Normal subtype cannot hit Ghost', () => expect(hit('First Impression', p('Ghost')).range()).toEqual([0, 0]));
  test('Nature Power becomes Smog', () => expect(hit('Nature Power').damage).toEqual(hit('Smog').damage));
  test('entry abilities and seed affect stats', () => {
    expect(hit('Tackle', p('Normal', 'Big Pecks')).defender.boosts.def).toBe(1);
    expect(hit('Tackle', p(), p('Normal', 'Early Bird')).attacker.boosts.atk).toBe(1);
    expect(hit('Psychic', p(), p('Normal', 'Frisk')).defender.boosts.spd).toBe(-1);
  });
  test('physical Normal boost does not affect special Normal', () => {
    expect(hit('Tackle').rawDesc.moveBP).toBe(60);
    expect(hit('Hyper Voice').rawDesc.moveBP).toBe(90);
  });
});
