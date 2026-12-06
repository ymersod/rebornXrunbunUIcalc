import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
const gen=Generations.get(9); const p=()=>new Pokemon(gen,'Mew',{ability:''});
const f=()=>new Field({terrain:'Bewitched Woods'});
const hit=(name:string,d=p())=>calculate(gen,p(),d,new Move(gen,name),f());
describe('Bewitched Woods',()=>{
 test('Fairy reverses Steel resistance',()=>{const d=new Pokemon(gen,'Mew',{overrides:{types:['Steel']}});expect(hit('Moonblast',d).range()[0]).toBeGreaterThan(hit('Moonblast').range()[1]);});
 test('Nature Power becomes Dazzling Gleam',()=>expect(hit('Nature Power').damage).toEqual(hit('Dazzling Gleam').damage));
 test('grounded Grass recovery cancels corrupted dreams',()=>{const d=p();d.types=['Grass'];d.status='slp';expect(getEndOfTurn(gen,p(),d,new Move(gen,'Tackle'),f()).damage).toBe(0);});
 test('seed raises special defense and supplies Ingrain recovery',()=>{const d=new Pokemon(gen,'Mew',{ability:'',item:'Magical Seed'});expect(hit('Tackle',d).defender.boosts.spd).toBe(1);expect(getEndOfTurn(gen,p(),d,new Move(gen,'Tackle'),f()).damage).toBe(Math.floor(d.maxHP()/16));});
});
