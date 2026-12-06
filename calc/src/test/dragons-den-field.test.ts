import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = (type: any = 'Normal', ability = '') => new Pokemon(gen,'Mew',{ability,overrides:{types:[type]}});
const hit = (name: string, d = p(), a = p()) => calculate(gen,a,d,new Move(gen,name),new Field({terrain:"Dragon's Den"}));
test('Dragon Den current move and type multipliers', () => {
 expect(hit('Pay Day').rawDesc.moveBP).toBe(60);
 expect(hit('Luster Purge').rawDesc.moveBP).toBe(new Move(gen,'Luster Purge').bp * 2);
 expect(hit('Power Gem').rawDesc.moveBP).toBe(156);
 expect(hit('Strength').move.type).toBe('Rock');
 expect(hit('Strength').rawDesc.moveBP).toBe(156);
 expect(hit('Earthquake',p('Grass')).range()[1]).toBeGreaterThan(hit('Earthquake',p('Water')).range()[1]);
});
test('Dragon Den abilities and Nature Power', () => {
 expect(hit('Nature Power').damage).toEqual(hit('Dragon Pulse').damage);
 expect(hit('Tackle',p('Normal','Magma Armor')).defender.boosts.spd).toBe(1);
 expect(hit('Flamethrower',p('Normal','Magma Armor')).range()).toEqual([0,0]);
 expect(hit('Tackle',p(),p('Normal','Dragonize')).move.type).toBe('Dragon');
 expect(hit('Dragon Pulse',p(),p('Normal',"Dragon's Maw")).range()[1]).toBeGreaterThan(hit('Dragon Pulse').range()[1]*1.9);
});
test('Dragon Den removes snowy weather and overlays', () => {
 const result = calculate(gen,p(),p(),new Move(gen,'Tackle'),new Field({terrain:"Dragon's Den",weather:'Snow',overlay:'Grassy'}));
 expect(result.field.weather).toBeUndefined(); expect(result.field.overlay).toBeUndefined();
});
