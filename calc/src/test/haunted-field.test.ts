import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
const gen=Generations.get(9); const p=(name='Mew')=>new Pokemon(gen,name,{ability:''});
const f=()=>new Field({terrain:'Haunted'});
const hit=(name:string,d=p())=>calculate(gen,p(),d,new Move(gen,name),f());
describe('Haunted Field',()=>{
 test('Ghost hits Normal and fixed damage scales',()=>{expect(hit('Shadow Ball',p('Snorlax')).range()[0]).toBeGreaterThan(0);expect(hit('Night Shade').range()).toEqual([150,150]);});
 test('Nature Power and seed burn',()=>{expect(hit('Nature Power').damage).toEqual(hit('Phantom Force').damage);const a=new Pokemon(gen,'Mew',{ability:'',item:'Magical Seed'});expect(calculate(gen,a,p(),new Move(gen,'Tackle'),f()).attacker.status).toBe('brn');});
 test('Ghost is immune to corrupted dreams',()=>{const d=p('Gengar');d.status='slp';expect(getEndOfTurn(gen,p(),d,new Move(gen,'Tackle'),f()).damage).toBe(0);});
});
