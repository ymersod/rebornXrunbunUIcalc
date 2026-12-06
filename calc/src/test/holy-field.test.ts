import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = () => new Pokemon(gen, 'Mew');
const hit = (name: string, defender = p(), field = new Field({terrain: 'Holy'})) => calculate(gen, p(), defender, new Move(gen, name), field);
describe('Blessed Field v14', () => {
  test('Nature Power is Judgment', () => expect(hit('Nature Power').damage).toEqual(hit('Judgment').damage));
  test('Normal hits Ghost/Dark with each weakness', () => {
    const ghost = new Pokemon(gen, 'Mew', {overrides: {types: ['Ghost']}});
    const dual = new Pokemon(gen, 'Mew', {overrides: {types: ['Ghost', 'Dark']}});
    expect(hit('Tackle', ghost).range()[0]).toBeGreaterThan(hit('Tackle').range()[1]);
    expect(hit('Tackle', dual).range()[0]).toBeGreaterThan(hit('Tackle', ghost).range()[1]);
  });
  test('Nature madness removes 66 percent current HP', () => expect(hit("Nature's Madness").damage).toBe(Math.floor(p().curHP()*.66)));
  test('allies avoid damage and flag survives clone', () => {
    const f = new Field({terrain: 'Holy', isTargetingAlly: true});
    expect(f.clone().isTargetingAlly).toBe(true);
    expect(hit('Earthquake', p(), f).damage).toBe(0);
  });
});
