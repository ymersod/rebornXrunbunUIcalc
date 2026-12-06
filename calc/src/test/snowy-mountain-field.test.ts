import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
test('Snowy Mountain stacks Icy Wind with strong winds', () => {
 const run = (name: string, wind = false) => calculate(gen,new Pokemon(gen,'Mew'),new Pokemon(gen,'Mew'),new Move(gen,name),new Field({terrain:'Snowy Mt',weather:wind ? 'Strong Winds' : undefined}));
 expect(run('Icy Wind',true).range()[1]).toBeGreaterThan(run('Icy Wind').range()[1]);
 expect(run('Nature Power').move.name).toBe('Avalanche');
});
