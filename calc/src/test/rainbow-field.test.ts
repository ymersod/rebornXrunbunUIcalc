import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
const gen = Generations.get(9);
const p = (ability = '') => new Pokemon(gen, 'Mew', {ability});
const hit = (name: string, field = new Field({terrain: 'Rainbow'}), defender = p()) => calculate(gen, p(), defender, new Move(gen, name), field);
describe('Rainbow Field v14', () => {
  test('Weather Ball doubles without weather and receives both rainbow bonuses', () => expect(hit('Weather Ball').rawDesc.moveBP).toBe(225));
  test('Nature Power and Terrain Pulse have different types', () => {
    expect(hit('Nature Power').damage).toEqual(hit('Aurora Beam').damage);
    expect(hit('Terrain Pulse').move.type).toBe('Dragon');
  });
  test('selected random type only changes effectiveness', () => {
    const field = new Field({terrain: 'Rainbow', rainbowType: 'Electric'});
    expect(field.clone().rainbowType).toBe('Electric');
    expect(hit('Hyper Voice', field, p('Volt Absorb')).damage).toEqual(hit('Hyper Voice', field).damage);
    expect(hit('Hyper Voice', field).move.type).toBe('Normal');
  });
  test('overlay uses weaker bonus without full-field named move bonus', () => {
    expect(hit('Weather Ball', new Field({overlay: 'Rainbow'})).range()[1]).toBeLessThan(hit('Weather Ball').range()[0]);
  });
  test('sleep recovery stacks with Leftovers and disables Bad Dreams', () => {
    const defender = new Pokemon(gen, 'Mew', {status: 'slp', item: 'Leftovers'});
    expect(getEndOfTurn(gen, p('Bad Dreams'), defender, new Move(gen, 'Tackle'), new Field({terrain: 'Rainbow'})).damage).toBe(42);
  });
  test('Rainbow overlay gives Dragon typing and other overlays take precedence over Rainbow', () => {
    const overlay = new Field({terrain: 'Fairy Tale', overlay: 'Rainbow'});
    const result = calculate(gen, p('Mimicry'), p(), new Move(gen, 'Terrain Pulse'), overlay);
    expect(result.attacker.types).toEqual(['Dragon']);
    expect(result.move.type).toBe('Dragon');
    expect(overlay.clone().overlay).toBe('Rainbow');
    const electric = new Field({terrain: 'Rainbow', overlay: 'Electric'});
    const overridden = calculate(gen, p('Mimicry'), p(), new Move(gen, 'Terrain Pulse'), electric);
    expect(overridden.attacker.types).toEqual(['Electric']);
    expect(overridden.move.type).toBe('Electric');
  });

});
