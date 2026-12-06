import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
const gen = Generations.get(9);
const p = (ability = '') => new Pokemon(gen, 'Mew', {ability});
const f = () => new Field({terrain: 'Burning'});
describe('v14 Volcanic / Burning', () => {
  test('Rock Slide gains Fire effectiveness without triggering Flash Fire', () => {
    const plain = calculate(gen, p(), p(), new Move(gen, 'Rock Slide'), f());
    const absorb = calculate(gen, p(), p('Flash Fire'), new Move(gen, 'Rock Slide'), f());
    expect(absorb.damage).toEqual(plain.damage);
    const grass = new Pokemon(gen, 'Tangela', {ability: ''});
    expect(calculate(gen, p(), grass, new Move(gen, 'Rock Slide'), f()).range()[0]).toBeGreaterThan(plain.range()[0]);
  });
  test('field residual damage uses Fire effectiveness', () => {
    expect(getEndOfTurn(gen, p(), p(), new Move(gen, 'Tackle'), f()).damage).toBe(-42);
    expect(getEndOfTurn(gen, p(), p('Well-Baked Body'), new Move(gen, 'Tackle'), f()).damage).toBe(0);
    expect(getEndOfTurn(gen, p(), p('Ice Body'), new Move(gen, 'Tackle'), f()).damage).toBe(-85);
  });
  test('Aqua Ring protects against field damage while healing', () => {
    const field = f(); field.defenderSide.isAquaRing = true;
    expect(getEndOfTurn(gen, p(), p(), new Move(gen, 'Tackle'), field).damage).toBe(21);
  });
});
