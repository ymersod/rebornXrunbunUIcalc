import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getRecovery} from '../desc';
const gen = Generations.get(9);
const f = new Field({terrain: 'Grassy'});
const p = () => new Pokemon(gen, 'Mew');
const hit = (move: string) => calculate(gen, p(), p(), new Move(gen, move), f);
describe('v14 Grassy Terrain', () => {
  test('Gust gets the wind bonus without the obsolete transition bonus', () => {
    expect(hit('Gust').rawDesc.moveBP).toBe(60);
  });
  test('Surf is weakened and Fire still catches the grass alight', () => {
    expect(hit('Surf').rawDesc.moveBP).toBe(45);
    expect(hit('Flamethrower').rawDesc.moveBP).toBe(135);
  });
  test('Grassy Glide has priority and drain moves recover 75%', () => {
    expect(hit('Grassy Glide').move.priority).toBe(1);
    expect(hit('Giga Drain').move.drain).toEqual([3, 4]);
  });
  test('Big Root increases recovery after the drain cap', () => {
    const result = hit('Giga Drain');
    const attacker = new Pokemon(gen, 'Mew', {item: 'Big Root'});
    expect(getRecovery(gen, attacker, p(), result.move, 100, '%', f).recovery).toEqual([120, 120]);
  });
  test('Overgrow activates at full HP', () => {
    const result = calculate(gen, new Pokemon(gen, 'Mew', {ability: 'Overgrow'}), p(), new Move(gen, 'Energy Ball'), f);
    expect(result.range()[0]).toBeGreaterThan(hit('Energy Ball').range()[1]);
  });
});
