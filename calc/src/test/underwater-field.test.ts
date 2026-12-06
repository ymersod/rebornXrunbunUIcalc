import {calculate, Field, Generations, Move, Pokemon} from '../index';
import {getEndOfTurn} from '../desc';
import {getFinalSpeed} from '../mechanics/util';
const gen = Generations.get(9);
const p = () => new Pokemon(gen, 'Mew');
const f = () => new Field({terrain: 'Underwater'});
const hit = (name: string, attacker = p(), defender = p(), field = f()) => calculate(gen, attacker, defender, new Move(gen, name), field);
describe('Underwater Field', () => {
  test('Water physical moves are not halved', () => expect(hit('Waterfall').rawDesc.moveBP).toBe(120));
  test('Water-type attackers bypass physical penalty', () => {
    expect(hit('Tackle').rawDesc.moveBP).toBe(20);
    expect(hit('Tackle', new Pokemon(gen, 'Blastoise')).rawDesc.moveBP).toBe(40);
  });
  test('Fire fails and weather is suppressed', () => {
    expect(hit('Flamethrower').range()).toEqual([0, 0]);
    expect(hit('Surf', p(), p(), new Field({terrain: 'Underwater', weather: 'Rain'})).damage).toEqual(hit('Surf').damage);
  });
  test('Ground secondary typing does not activate Water Absorb', () => expect(hit('Earthquake', p(), new Pokemon(gen, 'Mew', {ability: 'Water Absorb'})).damage).toEqual(hit('Earthquake').damage));
  test('residual weakness scaling and immunity', () => {
    const rock = new Pokemon(gen, 'Regirock', {ability: 'Clear Body'});
    expect(getEndOfTurn(gen, p(), rock, new Move(gen, 'Tackle'), f()).damage).toBe(-Math.floor(rock.maxHP()/4));
    rock.ability = 'Storm Drain' as typeof rock.ability;
    expect(getEndOfTurn(gen, p(), rock, new Move(gen, 'Tackle'), f()).damage).toBe(0);
  });
  test('Surge Surfer prevents slowing without doubling speed', () => {
    const pokemon = new Pokemon(gen, 'Mew', {ability: 'Surge Surfer'});
    expect(getFinalSpeed(gen, pokemon, f(), f().attackerSide)).toBe(pokemon.rawStats.spe);
  });
});
