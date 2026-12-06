import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = (options = {}) => new Pokemon(gen, 'Mew', options);
const hit = (name: string, attacker = p(), defender = p()) => calculate(gen, attacker, defender, new Move(gen, name), new Field({terrain: 'Glitch'}));
describe('v14 Glitch', () => {
  test('Fairy becomes Normal, Steel stays physical Steel and Dark stays special Dark', () => {
    expect(hit('Moonblast').move.type).toBe('Normal');
    expect(hit('Flash Cannon').move.type).toBe('Steel');
    expect(hit('Flash Cannon').move.category).toBe('Physical');
    expect(hit('Knock Off').move.type).toBe('Dark');
    expect(hit('Knock Off').move.category).toBe('Special');
  });
  test('Dragon is neutral even against Fairy; Psychic is immune to Ghost', () => {
    expect(hit('Dragon Pulse', p(), p({overrides: {types: ['Fairy']}})).damage).toEqual(hit('Dragon Pulse', p(), p({overrides: {types: ['Normal']}})).damage);
    expect(hit('Shadow Ball').damage).toBe(0);
  });
  test('items participate before special stat unification in both directions', () => {
    expect(hit('Surf', p({item: 'Assault Vest'})).damage).toEqual(hit('Surf', p({item: 'Choice Specs'})).damage);
    expect(hit('Surf', p(), p({item: 'Choice Specs'})).damage).toEqual(hit('Surf', p(), p({item: 'Assault Vest'})).damage);
    expect(hit('Surf', p({item: 'Eviolite'})).damage).toEqual(hit('Surf').damage);
  });
  test('seed and abilities become typeless; Download boosts both stats', () => {
    expect(hit('Surf', p({item: 'Synthetic Seed'})).attacker.types).toEqual(['???']);
    expect(hit('Surf', p({ability: 'RKS System'})).attacker.types).toEqual(['???']);
    const r = hit('Surf', p({ability: 'Download'}));
    expect(r.attacker.boosts.atk).toBe(1);
    expect(r.attacker.boosts.spa).toBe(1);
  });
});
