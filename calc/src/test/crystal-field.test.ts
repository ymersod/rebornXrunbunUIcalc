import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getHazards} from '../desc';
const gen = Generations.get(9);
const hit = (name: string, ability = '') => calculate(gen, new Pokemon(gen, 'Mew'), new Pokemon(gen, 'Mew', {ability}), new Move(gen, name), new Field({terrain: 'Crystal Fire'}));
describe('Crystal Cavern v14', () => {
  test('subtyping does not trigger ability immunity', () => expect(hit('Power Gem', 'Flash Fire').damage).toEqual(hit('Power Gem').damage));
  test('new named boosts and Nature Power', () => {
    expect(hit('Prismatic Laser').rawDesc.moveBP).toBe(240);
    expect(hit('Luster Purge').rawDesc.moveBP).toBe(105);
    expect(hit('Nature Power').damage).toEqual(hit('Power Gem').damage);
  });
  test('Prism Armor boosts defenses even on neutral hits', () => expect(hit('Tackle', 'Prism Armor').range()[1]).toBeLessThan(hit('Tackle').range()[0]));
  test('hazards use selected crystal type', () => {
    const f = new Field({terrain: 'Crystal Fire', defenderSide: {isSR: true}});
    const p = new Pokemon(gen, 'Venusaur');
    expect(getHazards(gen, p, f.defenderSide, f).damage).toBe(Math.floor(p.maxHP()/4));
  });
});
