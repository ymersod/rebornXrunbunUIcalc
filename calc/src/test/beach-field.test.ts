import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getRecovery} from '../desc';
const gen = Generations.get(9);
test('Beach seed guarantees critical hits; Nature Power uses Meditate', () => {
 const a = new Pokemon(gen, 'Mew', {item: 'Telluric Seed'}), d = new Pokemon(gen, 'Mew');
 expect(calculate(gen,a,d,new Move(gen,'Tackle'),new Field({terrain:'Ashen Beach'})).move.isCrit).toBe(true);
 expect(calculate(gen,a,d,new Move(gen,'Nature Power'),new Field({terrain:'Ashen Beach'})).move.name).toBe('Meditate');
});
test('Beach doubles Shell Bell recovery', () => {
 expect(getRecovery(gen,new Pokemon(gen,'Mew',{item:'Shell Bell'}),new Pokemon(gen,'Mew'),new Move(gen,'Tackle'),100,'%',new Field({terrain:'Ashen Beach'})).recovery).toEqual([25,25]);
});
