import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
const gen = Generations.get(9);
const p = () => new Pokemon(gen, 'Mew');
const f = () => new Field({terrain: 'Corrosive Mist'});
const hit = (name: string) => calculate(gen, p(), p(), new Move(gen, name), f());
describe('v14 Corrosive Mist', () => {
  test('Nature Power is a status move', () => {
    expect(hit('Nature Power').range()).toEqual([0, 0]);
    expect(hit('Nature Power').rawDesc.moveName).toBe('Corrosive Gas');
  });
  test('Barb Barrage doubles against a healthy target', () => expect(hit('Barb Barrage').rawDesc.moveBP).toBe(120));
  test('Misty Explosion gets its inherent bonus', () => expect(hit('Misty Explosion').rawDesc.moveBP).toBe(150));
  test('Poison Heal activates without poison status', () => {
    expect(getEndOfTurn(gen, p(), new Pokemon(gen, 'Mew', {ability: 'Poison Heal'}), new Move(gen, 'Tackle'), f()).damage).toBe(42);
  });
  test('Aqua Ring absorbs the poison', () => {
    const field = f(); field.defenderSide.isAquaRing = true;
    expect(getEndOfTurn(gen, p(), p(), new Move(gen, 'Tackle'), field).damage).toBe(-21);
  });
});
