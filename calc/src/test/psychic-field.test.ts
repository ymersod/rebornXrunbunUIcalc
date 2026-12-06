import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getFinalSpeed} from '../mechanics/util';
const gen=Generations.get(9); const p=(ability='')=>new Pokemon(gen,'Mew',{ability});
const hit=(move:string, ability='', field=new Field({terrain:'Psychic'}))=>calculate(gen,p(ability),p(),new Move(gen,move),field);
describe('Psychic Terrain',()=>{
 test('Pure Power boosts special instead of physical',()=>{expect(hit('Tackle','Pure Power').damage).toEqual(hit('Tackle').damage);expect(hit('Psychic','Pure Power').range()[0]).toBeGreaterThan(hit('Psychic').range()[1]);});
 test('overlay blocks priority and has smaller Psychic boost',()=>{const f=new Field({overlay:'Psychic'});expect(hit('Quick Attack','',f).range()).toEqual([0,0]);expect(hit('Psychic','',f).range()[1]).toBeLessThan(hit('Psychic').range()[1]);});
 test('named moves and Nature Power resolve correctly',()=>{expect(hit('Focus Blast').rawDesc.moveBP).toBe(180);expect(hit('Nature Power').damage).toEqual(hit('Psychic').damage);});
 test('Telepathy doubles speed only on full field',()=>{const poke=p('Telepathy');const f=new Field({terrain:'Psychic'});expect(getFinalSpeed(gen,poke,f,f.attackerSide)).toBe(poke.rawStats.spe*2);});
});
