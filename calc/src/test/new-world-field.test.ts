import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = (ability = '') => new Pokemon(gen, 'Mew', {ability});
const f = () => new Field({terrain: 'New World'});
const hit = (name: string, a = p(), d = p(), field = f()) => calculate(gen, a, d, new Move(gen, name), field);
describe('New World', () => {
  test('weather is terminated', () => expect(hit('Flamethrower', p(), p(), new Field({terrain:'New World', weather:'Rain'})).damage).toEqual(hit('Flamethrower').damage));
  test('Nature Power resolves to Spacial Rend', () => expect(hit('Nature Power').damage).toEqual(hit('Spacial Rend').damage));
  test('secondary Fire does not activate absorption', () => expect(hit('Doom Desire',p(),p('Flash Fire')).damage).toEqual(hit('Doom Desire').damage));
  test('ally Victory Star matches own Victory Star', () => expect(hit('Tackle',p(),p(),new Field({terrain:'New World',attackerSide:{isVictoryStar:true}})).damage).toEqual(hit('Tackle',p('Victory Star')).damage));
  test('Shadow Shield retains fullHP protection on neutral damage', () => {
    expect(hit('Tackle',p(),p('Shadow Shield')).range()[1]).toBeLessThan(hit('Tackle').range()[0] / 2);
  });
  test('selected random type survives clone and determines Terrain Pulse', () => {
    const field = new Field({terrain:'New World',attackerSide:{fieldType:'Water'}});
    expect(hit('Terrain Pulse',p('Mimicry'),p(),field).move.type).toBe('Water');
    expect(hit('Tackle',p('Mimicry'),p(),field).attacker.types).toEqual(['Water']);
  });
});
