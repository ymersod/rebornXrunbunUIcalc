import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = (options = {}) => new Pokemon(gen, 'Mew', options);
const field = new Field({terrain:'Forest'});
test('Forest Nature Power inherits Wood Hammer damage and recoil', () => {
  const nature = calculate(gen,p(),p(),new Move(gen,'Nature Power'),field);
  const wood = calculate(gen,p(),p(),new Move(gen,'Wood Hammer'),field);
  expect(nature.range()).toEqual(wood.range());
  expect(nature.recoil()).toEqual(wood.recoil());
});
test('Forest Cut gains Grass effectiveness and respects Sap Sipper', () => {
  const damage = (ability = '') => calculate(gen,p(),p({ability}),new Move(gen,'Cut'),field);
  expect(damage().rawDesc.moveBP).toBe(100);
  expect(damage('Sap Sipper').range()[1]).toBe(0);
});
test('Forest Chloroblast recoil is a quarter of maximum HP', () => {
  expect(calculate(gen,p(),p(),new Move(gen,'Chloroblast'),field).recoil().text).toBe('25% recoil damage');
});
