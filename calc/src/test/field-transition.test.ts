import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {Terrain} from '../data/interface';

const gen = Generations.get(9);
const pokemon = () => new Pokemon(gen, 'Mew');
const hit = (terrain: Terrain, name: string, transition = false) =>
  calculate(gen, pokemon(), pokemon(), new Move(gen, name),
    new Field({terrain, isFieldTransition: transition}));

test.each<[Terrain, string, number]>([
  ['Factory', 'Discharge', 96],
  ['Short-Circuit 1.5', 'Discharge', 120],
  ['Cave', 'Power Gem', 120],
  ['Corrupted Cave', 'Seed Flare', 216],
  ['Murkwater', 'Whirlpool', 52.5],
  ['Water', 'Dive', 144],
  ['Water', 'Sludge Wave', 114],
  ['Icy', 'Eruption', 75],
  ['Misty', 'Hurricane', 110],
  ['Grassy', 'Sludge Wave', 95],
  ['Flower Garden 3', 'Heat Wave', 142.5],
  ['Glitch', 'Splintered Stormshards', 190],
])('%s %s applies the selected transition once on top of intrinsic power', (terrain, name, intrinsic) => {
  const unchanged = hit(terrain, name);
  const transformed = hit(terrain, name, true);
  expect(unchanged.rawDesc.moveBP).toBeCloseTo(intrinsic);
  expect(transformed.rawDesc.moveBP).toBeCloseTo(intrinsic * 1.3);
  expect(transformed.rawDesc.isFieldTransition).toBe(true);
  expect(transformed.desc()).toContain('with field transition');
});

test('transition state survives clones and does not change fixed damage or failed attacks', () => {
  const field = new Field({terrain:'Cave',isFieldTransition:true});
  expect(field.clone().isFieldTransition).toBe(true);
  const fixed = calculate(gen,pokemon(),pokemon(),new Move(gen,'Seismic Toss'),field);
  expect(fixed.range()).toEqual([100,100]);
  expect(fixed.rawDesc.isFieldTransition).toBeUndefined();
  const failed = calculate(gen,pokemon(),pokemon(),new Move(gen,'Sky Drop'),field);
  expect(failed.range()).toEqual([0,0]);
  const move = new Move(gen,'Tackle');
  expect(calculate(gen,pokemon(),pokemon(),move,new Field({isFieldTransition:true})).damage)
    .toEqual(calculate(gen,pokemon(),pokemon(),move,new Field()).damage);
});

test('overlay removal alone leaves damage unboosted', () => {
  const field = new Field({terrain:'Factory',overlay:'Electric'});
  const move = new Move(gen,'Ice Spinner');
  expect(calculate(gen,pokemon(),pokemon(),move,field).rawDesc.moveBP).toBe(80);
  expect(calculate(gen,pokemon(),pokemon(),move,field).rawDesc.isFieldTransition).toBeUndefined();
});
