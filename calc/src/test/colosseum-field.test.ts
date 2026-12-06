import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = (ability = '') => new Pokemon(gen, 'Mew', {ability});
test('Colosseum Beat Up sums eligible party hits and Nature Power uses it', () => {
 const f = new Field({terrain:'Colosseum', attackerSide:{beatUpParty:[100,80,120]}});
 const hit = (name: string) => calculate(gen,p('No Guard'),p(),new Move(gen,name),f);
 expect(hit('Nature Power').damage).toEqual(hit('Beat Up').damage);
 const singles = [100,80,120].map(n => calculate(gen,p('No Guard'),p(),new Move(gen,'Beat Up',{overrides:{basePower:Math.floor(n/10)+5}}),new Field({terrain:'Colosseum'})).range()[1]);
 expect(hit('Beat Up').range()[1]).toBe(singles.reduce((a,b)=>a+b));
});
test('Colosseum protection, typing, armor and seed', () => {
 const f = new Field({terrain:'Colosseum',defenderSide:{isProtected:true}});
 expect(calculate(gen,p(),p(),new Move(gen,'First Impression'),f).range()[1]).toBeGreaterThan(0);
 expect(calculate(gen,p(),p(),new Move(gen,'Terrain Pulse'),new Field({terrain:'Colosseum'})).move.type).toBe('Steel');
 const r = calculate(gen,new Pokemon(gen,'Mew',{item:'Synthetic Seed'}),p('Battle Armor'),new Move(gen,'Tackle'),new Field({terrain:'Colosseum'}));
 expect(r.attacker.boosts.atk).toBe(2); expect(r.defender.boosts.def).toBe(1);
});

test('Colosseum indirect immunity and full-HP survival are reflected in reports', () => {
 const f = new Field({terrain:'Colosseum'});
 const r = calculate(gen,new Pokemon(gen,'Mew',{boosts:{atk:6}}),p('Stalwart'),new Move(gen,'Explosion'),f);
 expect(r.kochance().text).toContain('Stalwart');
 const w = calculate(gen,p('Wonder Guard'),p(),new Move(gen,'Double-Edge'),f);
 expect(w.recoil().text).toBe('');
});
