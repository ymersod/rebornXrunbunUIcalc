import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = () => new Pokemon(gen, 'Mew');
test('Shelter halves matching primary type damage and preserves selected state', () => {
 const field = new Field({defenderSide:{shelterType:'Normal'}});
 expect(field.clone().defenderSide.shelterType).toBe('Normal');
 const hit = calculate(gen,p(),p(),new Move(gen,'Tackle'),field);
 const base = calculate(gen,p(),p(),new Move(gen,'Tackle'),new Field());
 expect(hit.range()[1]).toBeLessThanOrEqual(Math.ceil(base.range()[1]/2));
 expect(hit.rawDesc.isShelter).toBe(true);
 expect(hit.desc()).toContain('through Shelter');
 expect(calculate(gen,p(),p(),new Move(gen,'Water Gun'),field).damage).toEqual(calculate(gen,p(),p(),new Move(gen,'Water Gun'),new Field()).damage);
 expect(new Field({defenderSide:{shelterType:'???'}}).clone().defenderSide.shelterType).toBe('???');
});
test('Shelter does not match a field-added secondary type', () => {
 const move = new Move(gen,'Earthquake');
 const field = new Field({terrain:'Rocky',defenderSide:{shelterType:'Rock'}});
 expect(calculate(gen,p(),p(),move,field).damage).toEqual(calculate(gen,p(),p(),move,new Field({terrain:'Rocky'})).damage);
});
test('Rocky Substitute blocks bullets only on Rocky and Hotshot bypasses it', () => {
 const field = new Field({terrain:'Rocky',defenderSide:{isRockySubstitute:true}});
 const move = new Move(gen,'Shadow Ball');
 expect(field.clone().defenderSide.isRockySubstitute).toBe(true);
 expect(calculate(gen,p(),p(),move,field).range()).toEqual([0,0]);
 expect(calculate(gen,new Pokemon(gen,'Mew',{ability:'Hotshot'}),p(),move,field).range()[1]).toBeGreaterThan(0);
 expect(calculate(gen,p(),p(),new Move(gen,'Psychic'),field).range()[1]).toBeGreaterThan(0);
 expect(calculate(gen,p(),p(),move,new Field({defenderSide:{isRockySubstitute:true}})).range()[1]).toBeGreaterThan(0);
});
