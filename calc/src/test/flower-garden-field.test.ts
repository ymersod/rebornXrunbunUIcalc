import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
import {Terrain} from '../data/interface';
const gen = Generations.get(9);
const p = (ability = '') => new Pokemon(gen, 'Mew', {ability});
const field = (stage: number) => new Field({terrain: `Flower Garden ${stage}` as Terrain});
const hit = (name: string, stage: number, attacker = p(), defender = p()) => calculate(gen, attacker, defender, new Move(gen, name), field(stage));
describe('Flower Garden stages', () => {
  test('Growth is non-damaging and stage 5 invokes Petal Blizzard', () => {
    expect(hit('Nature Power', 3).range()).toEqual([0, 0]);
    expect(hit('Nature Power', 5).damage).toEqual(hit('Petal Blizzard', 5).damage);
    expect(hit('Petal Dance', 5).move.target).toBe('allAdjacentFoes');
  });
  test('Bug boost starts at stage 3 and Cut starts at stage 2', () => {
    expect(hit('X-Scissor', 2).rawDesc.moveBP).toBe(80);
    expect(hit('X-Scissor', 3).rawDesc.moveBP).toBe(120);
    expect(hit('Cut', 1).rawDesc.moveBP).toBe(50);
    expect(hit('Cut', 2).rawDesc.moveBP).toBe(75);
  });
  test('stage 3 Overgrow is 1.6 and Swarm is 1.8', () => {
    const grass = hit('Energy Ball', 3, p('Overgrow')).range()[1] / hit('Energy Ball', 3).range()[1];
    const bug = hit('Bug Buzz', 3, p('Swarm')).range()[1] / hit('Bug Buzz', 3).range()[1];
    expect(grass).toBeGreaterThan(1.55); expect(grass).toBeLessThan(1.65);
    expect(bug).toBeGreaterThan(1.75); expect(bug).toBeLessThan(1.85);
  });
  test('Flower Veil halves damage independently of Grass protection', () => {
    expect(hit('Tackle', 3, p(), p('Flower Veil')).range()[1]).toBeLessThan(hit('Tackle', 3).range()[0]);
  });
  test('stage-specific Ingrain recovery and cloned ally state', () => {
    for (const stage of [1,2,3,4,5]) {
      const f = field(stage); f.defenderSide.isIngrain = true;
      expect(getEndOfTurn(gen, p(), p(), new Move(gen, 'Tackle'), f).damage).toBe([21,42,42,85,85][stage-1]);
      expect(f.clone().defenderSide.isIngrain).toBe(true);
    }
  });
});
