import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
test('Mountain wind boost stacks and Nature Power resolves', () => {
 const run = (name: string, wind = false) => calculate(gen,new Pokemon(gen,'Mew'),new Pokemon(gen,'Mew'),new Move(gen,name),new Field({terrain:'Mountain',weather:wind ? 'Strong Winds' : undefined}));
 expect(run('Fairy Wind',true).range()[1]).toBeGreaterThan(run('Fairy Wind').range()[1]);
 expect(run('Air Slash',true).range()[1]).toBeGreaterThan(run('Air Slash').range()[1]);
 expect(run('Nature Power').move.name).toBe('Rock Slide');
});
