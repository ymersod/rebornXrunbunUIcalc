import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
const gen=Generations.get(9); const p=(ability='')=>new Pokemon(gen,'Mew',{ability});
const f=()=>new Field({terrain:'Dimensional'});
const hit=(name:string,d=p())=>calculate(gen,p(),d,new Move(gen,name),f());
describe('Dimensional Field',()=>{
 test('fixed damage and Rage conversion',()=>{expect(hit('Dragon Rage').range()).toEqual([140,140]);expect(hit('Rage').move.type).toBe('Dark');});
 test('Nature Power and forbidden moves',()=>{expect(hit('Nature Power').damage).toEqual(hit('Dark Pulse').damage);expect(hit('Fly').range()).toEqual([0,0]);});
 test('Shadow Shield works below full HP',()=>{const d=p('Shadow Shield');d.originalCurHP=100;expect(hit('Tackle',d).range()[1]).toBeLessThan(hit('Tackle').range()[0]);});
 test('sleep residual and Shadow chart',()=>{const d=p();d.status='slp';expect(getEndOfTurn(gen,p(),d,new Move(gen,'Tackle'),f()).damage).toBe(-Math.floor(d.maxHP()/16));expect(gen.types.get('shadow' as any)!.effectiveness.Fairy).toBe(.5);});
});
