import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
const gen=Generations.get(9); const p=(type:any='Psychic',ability='')=>new Pokemon(gen,'Mew',{ability,overrides:{types:[type]}});
const f=()=>new Field({terrain:'Deux Finalis'});
const hit=(name:string,d=p(),a=p(),field=f())=>calculate(gen,a,d,new Move(gen,name),field);
describe('Deux Finalis',()=>{
 test('Fairy damage ignores type matchups',()=>expect(hit('Moonblast',p('Steel')).damage).toEqual(hit('Moonblast',p('Fighting')).damage));
 test('Nature Power uses Smelling Salts',()=>expect(hit('Nature Power').damage).toEqual(hit('Smelling Salts').damage));
 test('Brine always doubles but Water receives extra boost at half HP',()=>{const d=p();d.originalCurHP=100;expect(hit('Brine',d).range()[0]).toBeGreaterThan(hit('Brine').range()[1]);});
 test('rain disables defense boost',()=>{expect(hit('Tackle',p('Dragon')).range()[1]).toBeLessThan(hit('Tackle',p('Dragon'),p(),new Field({terrain:'Deux Finalis',weather:'Rain'})).range()[1]);});
 test('Beads of Ruin ignores field defenses and boosts against petrified targets',()=>{const d=p('Dragon');d.status='ptr';expect(hit('Psychic',d,p('Psychic','Beads of Ruin')).range()[0]).toBeGreaterThan(hit('Psychic',p('Dragon'),p('Psychic','Beads of Ruin')).range()[1]);});
 test('Magical Seed raises three stages',()=>{const d=new Pokemon(gen,'Mew',{item:'Magical Seed'});const r=hit('Tackle',d);expect([r.defender.boosts.def,r.defender.boosts.spd,r.defender.boosts.spe]).toEqual([1,1,1]);});
 test('Salt Cure always uses quarter HP',()=>{const d=p();d.isSaltCure=true;expect(getEndOfTurn(gen,p(),d,new Move(gen,'Tackle'),f()).damage).toBe(-Math.floor(d.maxHP()/4));});
 test('Amulet Coin removes critical damage bonus',()=>{const d=new Pokemon(gen,'Mew',{item:'Amulet Coin'});expect(calculate(gen,p(),d,new Move(gen,'Tackle',{isCrit:true}),f()).damage).toEqual(hit('Tackle',d).damage);});
});
