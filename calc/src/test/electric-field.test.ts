import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getFinalSpeed} from '../mechanics/util';
const gen = Generations.get(9);
const field = () => new Field({terrain: 'Electric'});
const pokemon = (ability = '') => new Pokemon(gen, 'Mew', {ability});
const hit = (move: string, ability = '', defenseAbility = '', f = field()) =>
  calculate(gen, pokemon(ability), pokemon(defenseAbility), new Move(gen, move), f);
describe('v14 Electric Terrain', () => {
  test('Surge Surfer doubles speed once', () => {
    const p = pokemon('Surge Surfer');
    expect(getFinalSpeed(gen, p, field(), field().attackerSide)).toBe(p.rawStats.spe * 2);
  });
  test('Quick Feet activates without status', () => {
    const p = pokemon('Quick Feet');
    expect(getFinalSpeed(gen, p, field(), field().attackerSide)).toBe(Math.floor(p.rawStats.spe * 1.5));
  });
  test('secondary typing does not trigger absorption', () => {
    expect(hit('Surf', '', 'Volt Absorb').damage).toEqual(hit('Surf').damage);
    expect(hit('Thunderbolt', '', 'Volt Absorb').range()).toEqual([0, 0]);
  });
  test('Teravolt bypasses Ground immunity', () => {
    const defender = new Pokemon(gen, 'Garchomp', {ability: ''});
    expect(calculate(gen, pokemon('Teravolt'), defender, new Move(gen, 'Thunderbolt'), field()).range()[0]).toBeGreaterThan(0);
    expect(calculate(gen, pokemon(), defender, new Move(gen, 'Thunderbolt'), field()).range()).toEqual([0, 0]);
  });
  test('recoil and drain', () => {
    expect(hit('Wild Charge').move.recoil).toBeUndefined();
    expect(hit('Parabolic Charge').move.drain).toEqual([3, 4]);
  });
  test('Focus Punch fails', () => {
    expect(hit('Focus Punch').range()).toEqual([0, 0]);
  });
  test('overlay is cloned without enabling full-field move buffs', () => {
    const overlay = new Field({overlay: 'Electric'});
    expect(overlay.clone().overlay).toBe('Electric');
    expect(hit('Surf', '', '', overlay).damage).toEqual(hit('Surf', '', '', new Field()).damage);
    expect(hit('Thunderbolt', '', '', overlay).range()[0]).toBeLessThan(hit('Thunderbolt').range()[0]);
    expect(hit('Thunderbolt', '', '', overlay).range()[0]).toBeGreaterThan(hit('Thunderbolt', '', '', new Field()).range()[0]);
  });
  test('Transistor uses v14 multiplier', () => {
    const ratio = hit('Thunderbolt', 'Transistor').range()[1] / hit('Thunderbolt').range()[1];
    expect(ratio).toBeGreaterThan(1.55);
    expect(ratio).toBeLessThan(1.65);
  });
});
