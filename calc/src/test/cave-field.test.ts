import {Field, Generations, Pokemon} from '../index';
import {getCaveCollapse} from '../desc';
const gen = Generations.get(9);
test('Cave collapse requires explicit state and respects survival abilities', () => {
 const p = (ability = '') => new Pokemon(gen,'Mew',{ability});
 const f = new Field({terrain:'Cave',isCaveCollapse:true});
 expect(getCaveCollapse(p(),new Field({terrain:'Cave'})).damage).toBe(0);
 expect(getCaveCollapse(p(),f).damage).toBe(341);
 expect(getCaveCollapse(p('Rock Head'),f).damage).toBe(0);
 expect(getCaveCollapse(p('Solid Rock'),f).damage).toBe(113);
 expect(getCaveCollapse(p('Sturdy'),f).damage).toBe(340);
 expect(f.clone().isCaveCollapse).toBe(true);
});
