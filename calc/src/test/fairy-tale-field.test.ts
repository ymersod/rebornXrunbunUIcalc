import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const hit = (name: string, ability = '', terrain: any = 'Fairy Tale') => calculate(gen, new Pokemon(gen, 'Mew', {ability}), new Pokemon(gen, 'Mew'), new Move(gen, name), new Field({terrain}));
describe('Fairy Tale v14', () => {
  test('Nature Power really becomes steel Secret Sword', () => {
    expect(hit('Nature Power').damage).toEqual(hit('Secret Sword').damage);
    expect(hit('Nature Power').move.type).toBe('Steel');
  });
  test('slicing applies to new slicing moves', () => expect(hit('Kowtow Cleave').range()[0]).toBeGreaterThan(hit('Kowtow Cleave', '', null).range()[1]));
  test('Mist Ball doubles', () => expect(hit('Mist Ball').range()[0]).toBeGreaterThan(hit('Mist Ball', '', null).range()[1]));
  test('Steely Spirit doubles steel damage', () => expect(hit('Iron Head', 'Steely Spirit').range()[0]).toBeGreaterThan(hit('Iron Head').range()[1]*1.5));
  test('Terrain Pulse is Fairy', () => expect(hit('Terrain Pulse').move.type).toBe('Fairy'));
});
