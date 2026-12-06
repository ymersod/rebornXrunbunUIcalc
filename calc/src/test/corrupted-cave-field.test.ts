import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getHazards, getEndOfTurn} from '../desc';
const gen = Generations.get(9);
const p = (ability = '') => new Pokemon(gen, 'Mew', {ability});
const f = () => new Field({terrain: 'Corrupted Cave'});
test('Corrupted Cave Nature Power and secondary Poison immunity', () => {
 const hit = (m: string, d = p()) => calculate(gen,p(),d,new Move(gen,m),f());
 expect(hit('Nature Power').damage).toEqual(hit('Gunk Shot').damage);
 expect(hit('Rock Slide', new Pokemon(gen,'Steelix')).range()).toEqual([0,0]);
});
test('Corrupted Cave residuals and Poison rocks', () => {
 const field = f(); field.defenderSide.isSR = true;
 expect(getHazards(gen,new Pokemon(gen,'Steelix'),field.defenderSide,field).damage).toBe(0);
 expect(getEndOfTurn(gen,p(),p('Poison Heal'),new Move(gen,'Tackle'),field).damage).toBe(42);
});
