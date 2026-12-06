import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getHazards} from '../desc';
const gen = Generations.get(9); const f = () => new Field({terrain:'Inverse'});
const p = () => new Pokemon(gen,'Mew');
describe('Inverse Field', () => {
  test('type immunity becomes weakness but ability immunity remains', () => {
    expect(calculate(gen,p(),new Pokemon(gen,'Gengar',{ability:'Cursed Body'}),new Move(gen,'Tackle'),f()).range()[0]).toBeGreaterThan(0);
    expect(calculate(gen,p(),new Pokemon(gen,'Mew',{ability:'Flash Fire'}),new Move(gen,'Flamethrower'),f()).range()).toEqual([0,0]);
  });
  test('Stealth Rock inverts both type factors before rounding', () => {
    const field=f();field.defenderSide.isSR=true;
    const d=new Pokemon(gen,'Charizard');
    expect(getHazards(gen,d,field.defenderSide,field).damage).toBe(Math.floor(d.maxHP()/32));
    const resistant=new Pokemon(gen,'Excadrill');
    expect(getHazards(gen,resistant,field.defenderSide,field).damage).toBe(Math.floor(resistant.maxHP()/2));
  });
  test('Magical Seed changes type and ability without giving stat boosts', () => {
    const r=calculate(gen,new Pokemon(gen,'Mew',{item:'Magical Seed'}),p(),new Move(gen,'Psychic'),f());
    expect(r.attacker.types).toEqual(['Normal']);expect(r.attacker.ability).toBe('Normalize');expect(r.attacker.boosts.spa).toBe(0);
  });
  test('Nature Power is non-damaging', () => expect(calculate(gen,p(),p(),new Move(gen,'Nature Power'),f()).range()).toEqual([0,0]));
});
