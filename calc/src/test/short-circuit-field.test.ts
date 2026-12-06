import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const hit = (name: string, options = {}, attacker = new Pokemon(gen, 'Mew'), defender = new Pokemon(gen, 'Mew')) => calculate(gen, attacker, defender, new Move(gen, name), new Field({terrain: 'Short-Circuit 0.5', ...options}));
describe('v14 Short-Circuit', () => {
  test('overlay locks maximum roll without stacking overlay bonus', () => {
    expect(hit('Thunderbolt').rawDesc.moveBP).toBe(45);
    expect(hit('Thunderbolt', {overlay: 'Electric'}).damage).toEqual(hit('Thunderbolt', {terrain: 'Short-Circuit 2'}).damage);
  });
  test('Steel Beam gains Electric typing and full HP recoil', () => {
    expect(hit('Steel Beam').rawDesc.moveBP).toBeCloseTo(233.38);
    expect(hit('Steel Beam').recoil().recoil).toBe(100);
    expect(hit('Steel Beam', {}, undefined, new Pokemon(gen, 'Sandshrew')).damage).toBe(0);
  });
  test('current named bonuses and Nature Power', () => {
    expect(hit('Lumina Crash').rawDesc.moveBP).toBe(120);
    expect(hit('Phantom Force').rawDesc.moveBP).toBe(117);
    expect(hit('Nature Power').damage).toEqual(hit('Discharge').damage);
  });
  test('Download increases both offensive stats', () => {
    const r = hit('Psychic', {}, new Pokemon(gen, 'Mew', {ability: 'Download'}));
    expect(r.attacker.boosts.atk).toBe(1);
    expect(r.attacker.boosts.spa).toBe(1);
  });
});
