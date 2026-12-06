import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = () => new Pokemon(gen, 'Mew');
const hit = (name: string, field = new Field({terrain: 'Starlight'}), defender = p()) => calculate(gen, p(), defender, new Move(gen, name), field);
describe('Starlight v14', () => {
  test('Nature Power really becomes Moonblast', () => expect(hit('Nature Power').damage).toEqual(hit('Moonblast').damage));
  test('Strong Winds retains field boosts; rain suppresses them', () => {
    expect(hit('Swift', new Field({terrain: 'Starlight', weather: 'Strong Winds'})).damage).toEqual(hit('Swift').damage);
    expect(hit('Swift').range()[0]).toBeGreaterThan(hit('Swift', new Field({terrain: 'Starlight', weather: 'Rain'})).range()[1]);
  });
  test('Solar Beam preserves Grass type and adds Fairy effectiveness', () => {
    expect(hit('Solar Beam').move.type).toBe('Grass');
    expect(hit('Solar Beam', new Field({terrain: 'Starlight', weather: 'Sun'}), new Pokemon(gen, 'Mew', {overrides: {types: ['Dragon']}})).range()[0]).toBeGreaterThan(0);
  });
  test('Mirror Armor protects its bearer and allies from priority', () => {
    expect(hit('Quick Attack', new Field({terrain: 'Starlight'}), new Pokemon(gen, 'Mew', {ability: 'Mirror Armor'})).damage).toBe(0);
    expect(hit('Quick Attack', new Field({terrain: 'Starlight', defenderSide: {isMirrorArmor: true}})).damage).toBe(0);
  });
  test('Shadow Shield retains extra reduction below full HP even for neutral damage', () => {
    const shield = new Pokemon(gen, 'Mew', {ability: 'Shadow Shield', curHP: 100});
    const plain = new Pokemon(gen, 'Mew', {curHP: 100});
    expect(hit('Tackle', undefined, shield).range()[1]).toBeLessThan(hit('Tackle', undefined, plain).range()[0]);
  });
  test('allied Victory Star survives cloning and boosts damage', () => {
    const f = new Field({terrain: 'Starlight', attackerSide: {isVictoryStar: true}});
    expect(f.clone().attackerSide.isVictoryStar).toBe(true);
    expect(hit('Tackle', f).range()[0]).toBeGreaterThan(hit('Tackle').range()[1]);
  });
  test('Terrain Pulse becomes Dark', () => expect(hit('Terrain Pulse').move.type).toBe('Dark'));
  test('Doom Desire secondary Fire only changes effectiveness', () => {
    expect(hit('Doom Desire', undefined, new Pokemon(gen, 'Mew', {ability: 'Flash Fire'})).damage).toEqual(hit('Doom Desire').damage);
    expect(hit('Doom Desire', new Field({terrain: 'Starlight', weather: 'Heavy Rain'})).range()[0]).toBeGreaterThan(0);
  });
  test('named and type bonuses stack and weather removes both', () => {
    expect(hit('Moonblast').rawDesc.moveBP).toBe(95 * 1.5 * 1.3);
    expect(hit('Moonblast', new Field({terrain: 'Starlight', weather: 'Rain'})).rawDesc.moveBP).toBe(95);
    expect(hit('Doom Desire').rawDesc.moveBP).toBe(560);
    expect(hit('Meteor Beam').rawDesc.moveBP).toBe(240);
  });
  test('Shadow Shield full HP reduction stacks with field reduction', () => {
    const full = hit('Tackle', undefined, new Pokemon(gen, 'Mew', {ability: 'Shadow Shield'}));
    const hurt = hit('Tackle', undefined, new Pokemon(gen, 'Mew', {ability: 'Shadow Shield', curHP: 100}));
    expect(full.range()[1]).toBeLessThan(hurt.range()[0]);
  });

});
