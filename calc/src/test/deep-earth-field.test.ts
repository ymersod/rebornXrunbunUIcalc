import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = (type: any = 'Normal', ability = '', weightkg = 20) => new Pokemon(gen,'Mew',{ability,overrides:{types:[type],weightkg}});
const hit = (name: string, d = p(), a = p()) => calculate(gen,a,d,new Move(gen,name),new Field({terrain:'Deep Earth'}));
test('Deep Earth gravity grounds Flying and Levitate but preserves field levitation', () => {
 expect(hit('Earthquake',p('Flying')).range()[0]).toBeGreaterThan(0);
 expect(hit('Earthquake',p('Normal','Levitate')).range()[0]).toBeGreaterThan(0);
 expect(hit('Earthquake',p('Normal','Magnet Pull')).range()).toEqual([0,0]);
 expect(hit('Thousand Arrows',p('Normal','Magnet Pull')).range()[0]).toBeGreaterThan(0);
 expect(hit('Fly').range()).toEqual([0,0]);
 expect(hit('Earthquake',new Pokemon(gen,'Mew',{ability:'Magnet Pull',item:'Iron Ball'})).range()[0]).toBeGreaterThan(0);
 expect(hit('Earthquake',p('Ground')).range()[1]).toBeLessThan(hit('Earthquake').range()[1] / 2);
});
test('Deep Earth weight and ratio are doubled', () => {
 expect(hit('Low Kick').rawDesc.moveBP).toBe(90);
 expect(hit('Heavy Slam',p('Normal','',20),p('Normal','',40)).rawDesc.moveBP).toBe(150);
 expect(hit('Topsy-Turvy').move.type).toBe('Ground');
 expect(hit('Topsy-Turvy').rawDesc.moveBP).toBe(90);
});
test('Deep Earth fixed damage and fixed maximum power', () => {
 expect(hit('Gravity').range()).toEqual([Math.floor(p().curHP()/2),Math.floor(p().curHP()/2)]);
 expect(hit('Nature Power').damage).toEqual(hit('Gravity').damage);
 expect(hit('Gravity',p('Dark')).range()).toEqual([0,0]);
 expect(hit('Seismic Toss').range()).toEqual([150,150]);
 expect(hit('Psywave').range()).toEqual([100,200]);
 expect(hit('Thousand Waves').rawDesc.moveBP).toBe(270);
 expect(hit('Wring Out',new Pokemon(gen,'Mew',{curHP:1})).rawDesc.moveBP).toBe(120);
});
test('Deep Earth item and entry ability stages', () => {
 expect(hit('Tackle',p('Normal','Heavy Metal')).defender.boosts.def).toBe(1);
 expect(hit('Tackle',p('Normal','Heavy Metal')).defender.boosts.spe).toBe(-1);
 expect(hit('Tackle',p(),p('Normal','Slow Start')).attacker.boosts.atk).toBe(1);
 expect(hit('Tackle',new Pokemon(gen,'Mew',{item:'Telluric Seed'})).defender.boosts.def).toBe(1);
});
