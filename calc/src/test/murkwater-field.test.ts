import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn, getHazards} from '../desc';
const gen = Generations.get(9);
const p = (ability = '') => new Pokemon(gen, 'Mew', {ability: ability as any});
const f = () => new Field({terrain: 'Murkwater'});
const hit = (name: string, defender = p(), field = f()) => calculate(gen, p(), defender, new Move(gen, name), field);
describe('Murkwater Surface', () => {
  test('Electric boost applies to airborne targets', () => expect(hit('Thunderbolt', new Pokemon(gen, 'Pidgeot')).rawDesc.moveBP).toBe(117));
  test('Sludge Wave secondary typing does not activate Water Absorb', () => expect(hit('Sludge Wave', p('Water Absorb')).damage).toEqual(hit('Sludge Wave').damage));
  test('Mud moves change primary type and Ground moves fail', () => {
    expect(hit('Mud Shot').move.type).toBe('Water');
    expect(hit('Mud Shot').rawDesc.moveBP).toBe(123.75);
    expect(hit('Earthquake').range()).toEqual([0, 0]);
  });
  test('Nature Power uses Sludge Wave', () => expect(hit('Nature Power').damage).toEqual(hit('Sludge Wave').damage));
  test('Barb Barrage doubles without poison', () => expect(hit('Barb Barrage').rawDesc.moveBP).toBe(180));
  test('field damage doubles only its own contribution', () => {
    const defender = p('Water Absorb');
    const field = f(); field.defenderSide.isAquaRing = true;
    expect(getEndOfTurn(gen, p(), defender, new Move(gen, 'Tackle'), field).damage).toBe(Math.floor(defender.maxHP()/16)-Math.floor(defender.maxHP()/4));
  });
  test('Dive quadruples field damage and Pastel Veil protects allies', () => {
    const defender = p(); const field = f(); field.defenderSide.isDiving = true;
    expect(getEndOfTurn(gen,p(),defender,new Move(gen,'Tackle'),field).damage).toBe(-Math.floor(defender.maxHP()/2));
    field.defenderSide.isPastelVeil = true;
    expect(getEndOfTurn(gen,p(),defender,new Move(gen,'Tackle'),field).damage).toBe(0);
  });
  test('Poison Heal recovers with and without poison', () => {
    const defender = p('Poison Heal');
    expect(getEndOfTurn(gen,p(),defender,new Move(gen,'Tackle'),f()).damage).toBe(Math.floor(defender.maxHP()/8));
    defender.status = 'tox';
    expect(getEndOfTurn(gen,p(),defender,new Move(gen,'Tackle'),f()).damage).toBe(2*Math.floor(defender.maxHP()/8));
  });
  test('Spikes sink', () => {
    const field = f(); field.defenderSide.spikes = 3;
    expect(getHazards(gen,p(),field.defenderSide,field).damage).toBe(0);
  });
});
