import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = (ability = '') => new Pokemon(gen, 'Mew', {ability});
const f = () => new Field({terrain: 'Factory'});
const hit = (name: string, attacker = p(), defender = p()) => calculate(gen, attacker, defender, new Move(gen, name), f());
describe('v14 Factory', () => {
  test('Electric gets 1.2, Double Iron Bash gets 2', () => {
    expect(hit('Thunderbolt').rawDesc.moveBP).toBe(108);
    expect(hit('Double Iron Bash').rawDesc.moveBP).toBe(120);
  });
  test('Nature Power resolves the actual multihit move', () => {
    expect(hit('Nature Power').damage).toEqual(hit('Gear Grind').damage);
    expect(hit('Nature Power').move.hits).toBe(2);
  });
  test('Steel Beam recoil is 25% maximum HP', () => expect(hit('Steel Beam').recoil().recoil).toBe(25));
  test('Download boosts two stages and Synthetic Seed enables critical hit', () => {
    expect(hit('Psychic', p('Download')).attacker.boosts.spa).toBe(2);
    expect(hit('Psychic', new Pokemon(gen, 'Mew', {item: 'Synthetic Seed'})).rawDesc.isCritical).toBe(true);
  });
  test('Super U.M.D. Move chooses the stronger resulting category', () => {
    expect(hit('Super U.M.D. Move', new Pokemon(gen, 'Mew', {boosts: {spa: 6}})).move.category).toBe('Special');
  });
});
