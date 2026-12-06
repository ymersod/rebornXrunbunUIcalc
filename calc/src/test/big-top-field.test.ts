import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = (options = {}) => new Pokemon(gen, 'Mew', options);
const hit = (name: string, roll?: number, options = {}) => calculate(gen, p(options), p(), new Move(gen, name), new Field({terrain: 'Big Top', highStrikerRoll: roll}));
describe('v14 Big Top', () => {
  test('High Striker applies to new moves before damage calculation', () => {
    expect(hit('Gigaton Hammer', 15).rawDesc.moveBP).toBe(480);
    expect(hit('Gigaton Hammer', 1).rawDesc.moveBP).toBe(80);
  });
  test('all rolls preserve the 15 equally probable source rolls', () => expect((hit('Pound').damage as number[]).length).toBe(240));
  test('maximizing abilities act before attack stages', () => {
    expect(hit('Pound', 1, {ability: 'Huge Power', boosts: {atk: -6}}).rawDesc.moveBP).toBe(40);
    expect(hit('Pound', 15, {ability: 'Huge Power', boosts: {atk: -6}}).rawDesc.moveBP).toBe(60);
  });
  test('Nature Power resolves Acrobatics', () => expect(hit('Nature Power').damage).toEqual(hit('Acrobatics').damage));
  test('manual roll survives field cloning', () => expect(new Field({highStrikerRoll: 12}).clone().highStrikerRoll).toBe(12));
});
