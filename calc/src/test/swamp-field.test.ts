import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
const gen = Generations.get(9);
const p = () => new Pokemon(gen, 'Mew');
const field = () => new Field({terrain: 'Swamp'});
const hit = (name: string, defender = p()) => calculate(gen, p(), defender, new Move(gen, name), field());
describe('v14 Swamp Field', () => {
  test('type-wide and named bonuses stack; Surf has no obsolete named bonus', () => {
    expect(hit('Surf').rawDesc.moveBP).toBe(117);
    expect(hit('Muddy Water').rawDesc.moveBP).toBe(175.5);
    expect(hit('Sludge Bomb').rawDesc.moveBP).toBe(90);
    expect(hit('Flamethrower').rawDesc.moveBP).toBe(72);
  });
  test('explosions fail', () => {
    for (const name of ['Explosion', 'Mind Blown', 'Self-Destruct']) expect(hit(name).range()).toEqual([0, 0]);
  });
  test('secondary Water does not trigger absorption', () => expect(hit('Smack Down', new Pokemon(gen, 'Mew', {ability: 'Water Absorb'})).damage).toEqual(hit('Smack Down').damage));
  test('Nature Power invokes Muddy Water', () => expect(hit('Nature Power').damage).toEqual(hit('Muddy Water').damage));
  test('seed only raises Defense and supplies Clear Body', () => {
    const result = hit('Tackle', new Pokemon(gen, 'Mew', {item: 'Telluric Seed'}));
    expect(result.defender.boosts.def).toBe(1); expect(result.defender.boosts.spd).toBe(0);
    expect(result.defender.ability).toBe('Clear Body');
  });
  test('sleep and Dry Skin apply independently; trapped sleepers take double', () => {
    const defender = new Pokemon(gen, 'Mew', {status: 'slp', ability: 'Dry Skin'});
    const f = field();
    expect(getEndOfTurn(gen, p(), defender, new Move(gen, 'Tackle'), f).damage).toBe(0);
    f.defenderSide.isTrapped = true;
    expect(f.clone().defenderSide.isTrapped).toBe(true);
    expect(getEndOfTurn(gen, p(), defender, new Move(gen, 'Tackle'), f).damage).toBe(-21);
  });
});
