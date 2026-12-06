import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = () => new Pokemon(gen, 'Mew');
const f = () => new Field({terrain: 'Sky'});
const hit = (name: string, attacker = p(), defender = p(), field = f()) => calculate(gen, attacker, defender, new Move(gen, name), field);
describe('Sky Field', () => {
  test('Nature Power invokes Sky Attack', () => expect(hit('Nature Power').damage).toEqual(hit('Sky Attack').damage));
  test('ground-based moves fail', () => {
    for (const name of ['Bulldoze', 'Dig', 'Earthquake', 'Magnitude']) expect(hit(name).range()).toEqual([0, 0]);
  });
  test('Gale Wings works below full HP', () => expect(hit('Air Slash', new Pokemon(gen, 'Mew', {ability: 'Gale Wings', originalCurHP: 100})).move.priority).toBe(1));
  test('Bonemerang hits Flying types', () => expect(hit('Bonemerang', p(), new Pokemon(gen, 'Pidgeot')).range()[0]).toBeGreaterThan(0));
  test('Weather Ball changes type in Strong Winds', () => expect(hit('Weather Ball', p(), p(), new Field({terrain: 'Sky', weather: 'Strong Winds'})).move.type).toBe('Flying'));
});
