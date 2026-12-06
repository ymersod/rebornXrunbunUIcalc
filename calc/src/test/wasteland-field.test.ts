import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn, getHazards, getRecovery, getWastelandHazards} from '../desc';
const gen = Generations.get(9);
const p = (ability = '') => new Pokemon(gen, 'Mew', {ability});
describe('Wasteland v14', () => {
  const f = () => new Field({terrain: 'Wasteland', defenderSide: {spikes: 2, toxicSpikes: 2, isSR: true}});
  test('consumes hazards once rather than treating them as entry or recurring damage', () => {
    expect(getHazards(gen, p(), f().defenderSide, f()).damage).toBe(0);
    expect(getEndOfTurn(gen, p(), p(), new Move(gen, 'Tackle'), f()).damage).toBe(0);
    expect(getWastelandHazards(gen, p(), f()).damage).toBe(395);
    expect(getWastelandHazards(gen, p('Magic Guard'), f()).damage).toBe(0);
    const field = f(); field.defenderSide.isSemiInvulnerable = true;
    expect(getWastelandHazards(gen, p(), field).damage).toBe(0);
  });
  test('drain becomes doubled negative recovery with Liquid Ooze', () => {
    expect(getRecovery(gen, p(), p('Liquid Ooze'), new Move(gen, 'Giga Drain'), 100, '%', f()).recovery).toEqual([-100, -100]);
  });
  test('Corrupted Cave doubles only drain damage, preserving Shell Bell recovery', () => {
    const field = new Field({terrain: 'Corrupted Cave'});
    const move = new Move(gen, 'Giga Drain');
    expect(getRecovery(gen, p(), p('Liquid Ooze'), move, 100, '%', field).recovery).toEqual([-100, -100]);
    const attacker = new Pokemon(gen, 'Mew', {item: 'Shell Bell'});
    expect(getRecovery(gen, attacker, p('Liquid Ooze'), move, 100, '%', field).recovery).toEqual([-87, -87]);
    attacker.ability = 'Magic Guard' as any;
    expect(getRecovery(gen, attacker, p('Liquid Ooze'), move, 100, '%', field).recovery).toEqual([13, 13]);
  });
  test('Nature Power invokes Gunk Shot and Poison Heal activates', () => {
    expect(calculate(gen, p(), p(), new Move(gen, 'Nature Power'), f()).move.name).toBe('Gunk Shot');
    expect(getEndOfTurn(gen, p(), p('Poison Heal'), new Move(gen, 'Tackle'), f()).damage).toBe(42);
  });
});
