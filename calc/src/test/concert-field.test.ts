import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = () => new Pokemon(gen,'Mew');
const hit = (hype: number, name = 'Tackle') => calculate(gen,p(),p(),new Move(gen,name),new Field({terrain:'Concert Venue',concertHype:hype}));
test('Fever Pitch uses selected volume and forces Concert extremes', () => {
 const move = new Move(gen, 'Fever Pitch');
 expect(move.type).toBe('Fire'); expect(move.flags.sound).toBeTruthy();
 expect(move.target).toBe('allAdjacent');
 for (const [volume, bp] of [[5,40],[6,50],[7,65],[8,70],[9,85],[10,100],[11,130]]) {
  const field = new Field({terrain:'Concert Venue', concertHype:1, feverPitchVolume:volume});
  expect(field.clone().feverPitchVolume).toBe(volume);
  expect(calculate(gen,p(),p(),move,field).rawDesc.moveBP).toBe(bp * 1.5);
 }
 expect(hit(0,'Fever Pitch').rawDesc.moveBP).toBe(60);
 expect(hit(3,'Fever Pitch').rawDesc.moveBP).toBe(195);
});
test('Hyped concerts suppress Comatose and optionally apply pending wake damage once', () => {
 const defender = new Pokemon(gen,'Mew',{ability:'Comatose'});
 const field = new Field({terrain:'Concert Venue',concertHype:2,defenderSide:{isConcertWakeUp:true}});
 const result = calculate(gen,p(),defender,new Move(gen,'Tackle'),field);
 expect(result.defender.ability).toBe('');
 expect(result.defender.curHP()).toBe(defender.maxHP()-Math.floor(defender.maxHP()/4));
 expect(result.field.defenderSide.isConcertWakeUp).toBe(false);
 const repeated = calculate(gen,p(),result.defender,new Move(gen,'Tackle'),result.field);
 expect(repeated.defender.curHP()).toBe(result.defender.curHP());
 expect(defender.curHP()).toBe(defender.maxHP());
 expect(calculate(gen,p(),defender,new Move(gen,'Tackle'),new Field({terrain:'Concert Venue',concertHype:1})).defender.ability).toBe('Comatose');
});
test('Wake damage can faint a sleeper before the selected attack', () => {
 const sleeper = new Pokemon(gen,'Mew',{status:'slp',curHP:10});
 const result = calculate(gen,sleeper,p(),new Move(gen,'Tackle'),new Field({terrain:'Concert Venue',concertHype:2,attackerSide:{isConcertWakeUp:true}}));
 expect(result.attacker.curHP()).toBe(0); expect(result.range()).toEqual([0,0]);
});
test('Concert hype selects exact extreme rolls and variable power', () => {
 expect(hit(0).range()[0]).toBe(hit(0).range()[1]);
 expect(hit(3).range()[0]).toBe(hit(3).range()[1]);
 expect(hit(3).range()[1]).toBeGreaterThan(hit(0).range()[1]);
 expect(hit(3,'Eruption').range()[1]).toBeGreaterThan(hit(0,'Eruption').range()[1]*20);
 expect(new Field({concertHype:3}).clone().concertHype).toBe(3);
});
test('Concert Nature Power and seed are effective', () => {
 expect(hit(1,'Nature Power').damage).toEqual(hit(1,'Hyper Voice').damage);
 const r = calculate(gen,new Pokemon(gen,'Mew',{item:'Synthetic Seed'}),p(),new Move(gen,'Psychic'),new Field({terrain:'Concert Venue'}));
 expect(r.attacker.boosts.spa).toBe(1); expect(r.field.attackerSide.isHelpingHand).toBe(true);
});

test('Fever Pitch wakes its user and is blocked by Soundproof', () => {
 const sleeper = new Pokemon(gen, 'Mew', {status:'slp'});
 const move = new Move(gen, 'Fever Pitch');
 const awake = calculate(gen, sleeper, p(), move, new Field());
 expect(awake.attacker.status).toBe('');
 expect(awake.range()[0]).toBeGreaterThan(0);
 expect(calculate(gen, sleeper, new Pokemon(gen,'Mew',{ability:'Soundproof'}), move, new Field()).range()).toEqual([0,0]);
 expect(sleeper.status).toBe('slp');
});

test('Super Hype repeat damage starts unboosted and caps at the Metronome maximum', () => {
 const attack = (uses: number, hype = 3, item = '') => calculate(gen,
  new Pokemon(gen, 'Mew', {item}), p(), new Move(gen, 'Tackle', {timesUsedWithMetronome: uses}),
  new Field({terrain:'Concert Venue', concertHype:hype}));
 for (let uses = 1; uses <= 5; uses++) {
  expect(attack(uses).range()[0]).toBeGreaterThan(attack(uses - 1).range()[0]);
  expect(attack(uses).damage).toEqual(attack(uses, 3, 'Metronome').damage);
 }
 expect(attack(5).damage).toEqual(attack(50).damage);
 expect(attack(0, 1).damage).toEqual(attack(5, 1).damage);
});
