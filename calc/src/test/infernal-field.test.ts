import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
const gen = Generations.get(9);
const p = () => new Pokemon(gen, 'Mew');
const f = () => new Field({terrain: 'Infernal'});
const hit = (name: string, attacker = p(), defender = p(), field = f()) => calculate(gen, attacker, defender, new Move(gen, name), field);
describe('Infernal Field', () => {
  test('Nature Power invokes Punishment', () => expect(hit('Nature Power').damage).toEqual(hit('Punishment').damage));
  test('Magma Armor blocks Fire attacks', () => expect(hit('Flamethrower', p(), new Pokemon(gen, 'Mew', {ability: 'Magma Armor'})).range()).toEqual([0, 0]));
  test('rain is suppressed', () => expect(hit('Flamethrower', p(), p(), new Field({terrain: 'Infernal', weather: 'Rain'})).damage).toEqual(hit('Flamethrower').damage));
  test('steel moves gain Fire secondary typing without absorption', () => {
    expect(hit('Iron Head', p(), new Pokemon(gen, 'Mew', {ability: 'Flash Fire'})).damage).toEqual(hit('Iron Head').damage);
  });
  test('Bad Dreams and field damage both apply', () => {
    expect(getEndOfTurn(gen, new Pokemon(gen, 'Mew', {ability: 'Bad Dreams'}), new Pokemon(gen, 'Mew', {status: 'slp'}), new Move(gen, 'Tackle'), f()).damage).toBe(-127);
  });
});
