import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = (type: any = 'Normal', ability = '') => new Pokemon(gen, 'Mew', {ability, overrides: {types: [type]}});
const hit = (name: string, d = p(), a = p()) => calculate(gen, a, d, new Move(gen, name), new Field({terrain: 'Back Alley'}));
describe('Back Alley', () => {
  test('First Impression includes Dark immunity matchups', () => expect(hit('First Impression', p('Fairy')).range()[1]).toBeLessThan(hit('First Impression', p()).range()[0]));
  test('Nature Power calls Beat Up', () => expect(hit('Nature Power').damage).toEqual(hit('Beat Up').damage));
  test('entry defenses and Download stages apply', () => {
    expect(hit('Tackle', p('Normal', 'Forewarn')).defender.boosts.def).toBe(1);
    expect(hit('Psychic', p(), p('Normal', 'Download')).attacker.boosts.spa).toBe(2);
  });
  test('Hustle boosts physical attack by 75 percent', () => {
    const r = hit('Tackle', p(), p('Normal', 'Hustle'));
    expect(r.range()[0]).toBeGreaterThan(hit('Tackle').range()[1] * 1.4);
  });
});
