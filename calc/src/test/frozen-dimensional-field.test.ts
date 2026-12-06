import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
const gen = Generations.get(9);
const p = () => new Pokemon(gen, 'Mew');
const f = () => new Field({terrain: 'Frozen Dimensional'});
const hit = (name: string, attacker = p(), defender = p()) => calculate(gen, attacker, defender, new Move(gen, name), f());
describe('Frozen Dimensional Field', () => {
  test('Nature Power invokes Ice Beam', () => {
    expect(hit('Nature Power').damage).toEqual(hit('Ice Beam').damage);
  });
  test('Rage becomes a Dark attack and Dragon Rage does fixed damage', () => {
    expect(hit('Rage').move.type).toBe('Dark');
    expect(hit('Rage').rawDesc.moveBP).toBe(135);
    expect(hit('Dragon Rage').range()).toEqual([140, 140]);
  });
  test('Power Trip gains 40 power per boost', () => {
    expect(hit('Power Trip', new Pokemon(gen, 'Mew', {boosts: {atk: 2}})).rawDesc.moveBP).toBe(150);
  });
  test('Flash Fire is disabled', () => {
    expect(hit('Flamethrower', p(), new Pokemon(gen, 'Mew', {ability: 'Flash Fire'})).range()[0]).toBeGreaterThan(0);
  });
  test('hail residual is doubled', () => {
    expect(getEndOfTurn(gen, p(), p(), new Move(gen, 'Tackle'), new Field({terrain: 'Frozen Dimensional', weather: 'Hail'})).damage).toBe(-42);
  });
});
