import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const hit = (move: string, defender = new Pokemon(gen, 'Mew'), field = new Field({terrain: 'Misty'})) =>
  calculate(gen, new Pokemon(gen, 'Mew'), defender, new Move(gen, move), field);
describe('v14 Misty Terrain', () => {
  test('all Fairy moves receive the boost exactly once', () => {
    expect(hit('Moonblast').rawDesc.moveBP).toBe(142.5);
    expect(hit('Play Rough').rawDesc.moveBP).toBe(135);
  });
  test('Terrain Pulse and Nature Power have distinct types', () => {
    expect(hit('Terrain Pulse').move.type).toBe('Fairy');
    expect(hit('Nature Power').move.type).toBe('Psychic');
  });
  test('Misty Explosion applies its inherent bonus once', () => {
    expect(hit('Misty Explosion').rawDesc.moveBP).toBe(225);
  });
  test('all three explosions fail', () => {
    for (const move of ['Explosion', 'Self-Destruct', 'Mind Blown']) expect(hit(move).range()).toEqual([0, 0]);
  });
  test('Pastel Veil protects its bearer and allies', () => {
    const direct = hit('Sludge Bomb', new Pokemon(gen, 'Mew', {ability: 'Pastel Veil'}));
    const ally = hit('Sludge Bomb', undefined, new Field({terrain: 'Misty', defenderSide: {isPastelVeil: true}}));
    expect(direct.damage).toEqual(ally.damage);
    expect(direct.range()[1]).toBeLessThan(hit('Sludge Bomb').range()[0]);
  });
});
