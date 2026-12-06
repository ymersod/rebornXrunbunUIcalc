import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = (options = {}) => new Pokemon(gen, 'Mew', options);
const hit = (name: string, a = p(), d = p()) => calculate(gen, a, d, new Move(gen, name), new Field({terrain: 'Chess Board'}));
describe('v14 Chess Board', () => {
  test('Nature Power calls Rock Ancient Power', () => expect(hit('Nature Power').damage).toEqual(hit('Ancient Power').damage));
  test('new en passant moves gain power', () => expect(hit('Kowtow Cleave').rawDesc.moveBP).toBe(127.5));
  test('piece boosts and confusion persist through cloning', () => {
    expect(hit('Psychic', p({chessPiece: 'Bishop'})).attacker.boosts.spa).toBe(1);
    expect(hit('Psychic', p(), p({chessPiece: 'Queen'})).defender.boosts.spd).toBe(1);
    expect(hit('Psychic', p(), p({isConfused: true})).range()[1]).toBeGreaterThan(hit('Psychic').range()[1]);
  });
  test('Klutz chess attacks fail, Poltergeist works without item', () => {
    expect(hit('Psychic', p({ability: 'Klutz'})).range()[1]).toBe(0);
    expect(hit('Poltergeist').range()[1]).toBeGreaterThan(0);
  });
});
