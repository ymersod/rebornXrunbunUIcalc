import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
const gen = Generations.get(9);
const p = () => new Pokemon(gen, 'Mew');
const f = () => new Field({terrain: 'Icy'});
const end = (defender: Pokemon, field = f()) => getEndOfTurn(gen, p(), defender, new Move(gen, 'Tackle'), field).damage;
describe('v14 Icy Field', () => {
  test('field alone does not cause hail damage', () => expect(end(p())).toBe(0));
  test('burn is applied once and Heatproof halves it', () => {
    expect(end(new Pokemon(gen, 'Mew', {status: 'brn'}))).toBe(-10);
    expect(end(new Pokemon(gen, 'Mew', {status: 'brn', ability: 'Heatproof'}))).toBe(-5);
    expect(end(new Pokemon(gen, 'Mew', {status: 'brn', ability: 'Magic Guard'}))).toBe(0);
  });
  test('Ice Body heals once with hail', () => {
    expect(end(new Pokemon(gen, 'Mew', {ability: 'Ice Body'}), new Field({terrain: 'Icy', weather: 'Hail'}))).toBe(21);
  });
  test('hail boosts only physical defense', () => {
    const defender = new Pokemon(gen, 'Glaceon');
    const hit = (name: string, field: Field) => calculate(gen, p(), defender, new Move(gen, name), field);
    const hail = new Field({terrain: 'Icy', weather: 'Hail'});
    expect(hit('Psychic', hail).damage).toEqual(hit('Psychic', f()).damage);
    expect(hit('Tackle', hail).range()[1]).toBeLessThan(hit('Tackle', f()).range()[0]);
  });
});
