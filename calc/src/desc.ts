import {Generation, Weather, Terrain, TypeName, ID} from './data/interface';
import {Field, Side} from './field';
import {Move} from './move';
import {Pokemon} from './pokemon';
import {Damage, damageRange} from './result';
import {error, toID} from './util';
// NOTE: This needs to come last to simplify bundling
import {isGrounded} from './mechanics/util';
import { magdmg, strikerdmg } from './mechanics/gen78';

export interface RawDesc {
  HPEVs?: string;
  attackBoost?: number;
  attackEVs?: string;
  attackerAbility?: string;
  attackerItem?: string;
  attackerName: string;
  attackerTera?: string;
  defenderAbility?: string;
  defenderItem?: string;
  defenderName: string;
  defenderTera?: string;
  defenseBoost?: number;
  defenseEVs?: string;
  hits?: number;
  alliesFainted?: number;
  isBeadsOfRuin?: boolean;
  isSwordOfRuin?: boolean;
  isTabletsOfRuin?: boolean;
  isVesselOfRuin?: boolean;
  isAuroraVeil?: boolean;
  isFlowerGiftAttacker?: boolean;
  isFlowerGiftDefender?: boolean;
  isFriendGuard?: boolean;
  isShelter?: boolean;
  isFieldTransition?: boolean;
  isHelpingHand?: boolean;
  isCritical?: boolean;
  isLightScreen?: boolean;
  isBurned?: boolean;
  isProtected?: boolean;
  isReflect?: boolean;
  isBattery?: boolean;
  isPowerSpot?: boolean;
  isWonderRoom?: boolean;
  isSwitching?: 'out' | 'in';
  moveBP?: number;
  moveName: string;
  moveTurns?: string;
  moveType?: TypeName;
  rivalry?: 'buffed' | 'nerfed';
  terrain?: Terrain;
  weather?: Weather;
  isDefenderDynamaxed?: boolean;
}

export function display(
  gen: Generation,
  attacker: Pokemon,
  defender: Pokemon,
  move: Move,
  field: Field,
  damage: Damage,
  rawDesc: RawDesc,
  notation = '%',
  err = true
) {
  const [minDamage, maxDamage] = damageRange(damage);
  const min = (typeof minDamage === 'number' ? minDamage : minDamage[0] + minDamage[1]) * move.hits;
  const max = (typeof maxDamage === 'number' ? maxDamage : maxDamage[0] + maxDamage[1]) * move.hits;

  const minDisplay = toDisplay(notation, min, defender.maxHP());
  const maxDisplay = toDisplay(notation, max, defender.maxHP());

  const desc = buildDescription(rawDesc, attacker, defender);
  const damageText = `${min}-${max} (${minDisplay} - ${maxDisplay}${notation})`;

  if (move.category === 'Status' && !move.named('Nature Power')) return `${desc}: ${damageText}`;
  const koChanceText = getKOChance(gen, attacker, defender, move, field, damage, err).text;
  return koChanceText ? `${desc}: ${damageText} -- ${koChanceText}` : `${desc}: ${damageText}`;
}

export function displayMove(
  gen: Generation,
  attacker: Pokemon,
  defender: Pokemon,
  move: Move,
  damage: Damage,
  notation = '%',
  field = new Field()
) {
  const [minDamage, maxDamage] = damageRange(damage);
  const min = (typeof minDamage === 'number' ? minDamage : minDamage[0] + minDamage[1]) * move.hits;
  const max = (typeof maxDamage === 'number' ? maxDamage : maxDamage[0] + maxDamage[1]) * move.hits;

  const minDisplay = toDisplay(notation, min, defender.maxHP());
  const maxDisplay = toDisplay(notation, max, defender.maxHP());

  const recoveryText = getRecovery(gen, attacker, defender, move, damage, notation, field).text;
  const recoilText = getRecoil(gen, attacker, defender, move, damage, notation, field).text;

  return `${minDisplay} - ${maxDisplay}${notation}${recoveryText &&
    ` (${recoveryText})`}${recoilText && ` (${recoilText})`}`;
}

export function getRecovery(
  gen: Generation,
  attacker: Pokemon,
  defender: Pokemon,
  move: Move,
  damage: Damage,
  notation = '%',
  field = new Field()
) {
  const [minDamage, maxDamage] = damageRange(damage);
  const minD = typeof minDamage === 'number' ? [minDamage] : minDamage;
  const maxD = typeof maxDamage === 'number' ? [maxDamage] : maxDamage;

  const recovery = [0, 0] as [number, number];
  let text = '';

  const ignoresShellBell =
    gen.num === 3 && move.named('Doom Desire', 'Future Sight');
  if (attacker.hasItem('Shell Bell') && !ignoresShellBell) {
    const divisor = field.hasTerrain('Ashen Beach') ? 4 : 8;
    const max = Math.round(defender.curHP() / divisor);
    for (let i = 0; i < minD.length; i++) {
      recovery[0] += Math.min(Math.round(minD[i] * move.hits / divisor), max);
      recovery[1] += Math.min(Math.round(maxD[i] * move.hits / divisor), max);
    }
  }

  if (move.named('G-Max Finale')) {
    recovery[0] = recovery[1] = Math.round(attacker.maxHP() / 6);
  }

  if (move.drain) {
    const percentHealed = move.drain[0] / move.drain[1];
    const root = attacker.hasItem('Big Root') ? (field.hasTerrain('Grassy') ? 1.6 : 1.3) : 1;
    const max = Math.round(defender.curHP() * percentHealed) * root;
    const ooze = defender.hasAbility('Liquid Ooze') ? (attacker.hasAbility('Magic Guard') ? 0 : field.hasTerrain('Wasteland', 'Corrupted Cave') ? -2 : -1) : 1;
    for (let i = 0; i < minD.length; i++) {
      recovery[0] += Math.min(Math.round(minD[i] * move.hits * percentHealed) * root, max) * ooze;
      recovery[1] += Math.min(Math.round(maxD[i] * move.hits * percentHealed) * root, max) * ooze;
    }
  }

  if (field.hasTerrain('Deux Finalis') && attacker.hasAbility('Dark Aura')) {
    for (let i = 0; i < minD.length; i++) {
      recovery[0] += Math.floor(Math.min(minD[i] * move.hits, defender.curHP()) / 3);
      recovery[1] += Math.floor(Math.min(maxD[i] * move.hits, defender.curHP()) / 3);
    }
  }
  recovery.sort((a, b) => a - b);
  if (recovery[0] === 0 && recovery[1] === 0) return {recovery, text};

  const minHealthRecovered = toDisplay(notation, recovery[0], attacker.maxHP());
  const maxHealthRecovered = toDisplay(notation, recovery[1], attacker.maxHP());

  text = `${minHealthRecovered} - ${maxHealthRecovered}${notation} ${recovery[1] < 0 ? "Liquid Ooze damage (negative recovery)" : "recovered"}`;
  return {recovery, text};
}

// TODO: return recoil damage as exact HP
export function getRecoil(
  gen: Generation,
  attacker: Pokemon,
  defender: Pokemon,
  move: Move,
  damage: Damage,
  notation = '%',
  field?: Field
) {
  if (field?.hasTerrain('Colosseum') && attacker.hasAbility('Wonder Guard') && !move.named('Struggle')) return {recoil: [0, 0] as [number, number], text: ''};
  const [minDamage, maxDamage] = damageRange(damage);
  const min = (typeof minDamage === 'number' ? minDamage : minDamage[0] + minDamage[1]) * move.hits;
  const max = (typeof maxDamage === 'number' ? maxDamage : maxDamage[0] + maxDamage[1]) * move.hits;

  let recoil: [number, number] | number = [0, 0];
  let text = '';

  const damageOverflow = minDamage > defender.curHP() || maxDamage > defender.curHP();
  if (move.fieldRecoil) {
    const fraction = move.fieldRecoil[0] / move.fieldRecoil[1];
    recoil = toDisplay(notation, attacker.maxHP() * fraction, attacker.maxHP());
    text = `${fraction * 100}% max HP recoil damage`;
  } else if (move.recoil) {
    const mod = (move.recoil[0] / move.recoil[1]) * 100;
    let minRecoilDamage, maxRecoilDamage;
    if (damageOverflow) {
      minRecoilDamage =
        toDisplay(notation, defender.curHP() * mod, attacker.maxHP(), 100);
      maxRecoilDamage =
        toDisplay(notation, defender.curHP() * mod, attacker.maxHP(), 100);
    } else {
      minRecoilDamage = toDisplay(
        notation, Math.min(min, defender.curHP()) * mod, attacker.maxHP(), 100
      );
      maxRecoilDamage = toDisplay(
        notation, Math.min(max, defender.curHP()) * mod, attacker.maxHP(), 100
      );
    }
    if (!attacker.hasAbility('Rock Head')) {
      recoil = [minRecoilDamage, maxRecoilDamage];
      text = `${minRecoilDamage} - ${maxRecoilDamage}${notation} recoil damage`;
    }
  } else if (move.hasCrashDamage) {
    const genMultiplier = gen.num === 2 ? 12.5 : gen.num >= 3 ? 50 : 1;

    let minRecoilDamage, maxRecoilDamage;
    if (damageOverflow && gen.num !== 2) {
      minRecoilDamage =
        toDisplay(notation, defender.curHP() * genMultiplier, attacker.maxHP(), 100);
      maxRecoilDamage =
        toDisplay(notation, defender.curHP() * genMultiplier, attacker.maxHP(), 100);
    } else {
      minRecoilDamage = toDisplay(
        notation, Math.min(min, defender.maxHP()) * genMultiplier, attacker.maxHP(), 100
      );
      maxRecoilDamage = toDisplay(
        notation, Math.min(max, defender.maxHP()) * genMultiplier, attacker.maxHP(), 100
      );
    }

    recoil = [minRecoilDamage, maxRecoilDamage];
    switch (gen.num) {
    case 1:
      recoil = toDisplay(notation, 1, attacker.maxHP());
      text = '1hp damage on miss';
      break;
    case 2: case 3: case 4:
      if (defender.hasType('Ghost')) {
        if (gen.num === 4) {
          const gen4CrashDamage = Math.floor(((defender.maxHP() * 0.5) / attacker.maxHP()) * 100);
          recoil = notation === '%' ? gen4CrashDamage : Math.floor((gen4CrashDamage / 100) * 48);
          text = `${gen4CrashDamage}% crash damage`;
        } else {
          recoil = 0;
          text = 'no crash damage on Ghost types';
        }
      } else {
        text = `${minRecoilDamage} - ${maxRecoilDamage}${notation} crash damage on miss`;
      }
      break;
    default:
      recoil = notation === '%' ? 24 : 50;
      text = '50% crash damage';
    }
  } else if (move.struggleRecoil) {
    recoil = notation === '%' ? 12 : 25;
    text = '25% struggle damage';
    // Struggle recoil is actually rounded down in Gen 4 per DaWoblefet's research, but until we
    // return recoil damage as exact HP the best we can do is add some more text to this effect
    if (gen.num === 4) text += ' (rounded down)';
  } else if (move.mindBlownRecoil) {
    const fraction = move.named('Chloroblast') && field && field.hasTerrain('Forest') ? 25 : 50;
    recoil = notation === '%' ? fraction * 48 / 100 : fraction;
    text = `${fraction}% recoil damage`;
  }

  return {recoil, text};
}

export function getKOChance(
  gen: Generation,
  attacker: Pokemon,
  defender: Pokemon,
  move: Move,
  field: Field,
  damage: Damage,
  err = true
) {
  if (move.named('Magnitude') && !field.hasTerrain('Big Top')) {
      damage = combine(magdmg);
  }
  else {
      damage = combine(damage);
  }
  if (isNaN(damage[0])) {
    error(err, 'damage[0] must be a number.');
    return {chance: 0, n: 0, text: ''};
  }
  if (damage[damage.length - 1] === 0) {
    error(err, 'damage[damage.length - 1] === 0.');
    return {chance: 0, n: 0, text: ''};
  }

  // Code doesn't really work if these aren't set.
  if (move.timesUsed === undefined) move.timesUsed = 1;
  if (move.timesUsedWithMetronome === undefined) move.timesUsedWithMetronome = 1;

  if (field.hasTerrain('Chess Board') && defender.chessPiece === 'Pawn' &&
      defender.curHP() === defender.maxHP() && move.hits === 1 &&
      !field.defenderSide.isSR && !field.defenderSide.spikes && !field.defenderSide.steelsurge &&
      damage[damage.length - 1] >= defender.curHP()) {
    return {chance: 0, n: 1, text: 'survives the hit as a Pawn (Focus Sash effect; residual damage may KO)'};
  }
  if (field.hasTerrain('Colosseum') && defender.hasAbility('Stalwart', 'Sturdy') &&
      defender.curHP() === defender.maxHP() && move.hits === 1 && !move.named('Beat Up') &&
      !attacker.hasAbility('Mold Breaker', 'Teravolt', 'Turboblaze', 'Parental Bond') &&
      getHazards(gen, defender, field.defenderSide, field).damage === 0 &&
      damage[damage.length - 1] >= defender.curHP()) {
    return {chance: 0, n: 1, text: `cannot OHKO from full HP (${defender.ability})`};
  }
  if (damage[0] >= defender.maxHP() && move.timesUsed === 1 && move.timesUsedWithMetronome === 1) {
    return {chance: 1, n: 1, text: 'guaranteed OHKO'};
  }

  const hazards = getHazards(gen, defender, field.defenderSide, field);
  const eot = getEndOfTurn(gen, attacker, defender, move, field);
  const consumed = getWastelandHazards(gen, defender, field);
  const collapse = getCaveCollapse(defender, field);
  consumed.damage += collapse.damage;
  consumed.texts.push(...collapse.texts);
  const toxicCounter =
     defender.hasStatus('tox') && !defender.hasAbility('Magic Guard') && !(field.hasTerrain('Colosseum') && defender.hasAbility('Wonder Guard')) ? defender.toxicCounter : 0;
  // var berryHP = todo!s
  // multi-hit moves have too many possibilities for brute-forcing to work, so reduce it
  // to an approximate distribution
  let qualifier = '';
  if (move.hits > 1) {
    qualifier = 'approx. ';
    damage = squashMultihit(gen, damage, move.hits, err);
  }

  const hazardsText = hazards.texts.length > 0
    ? ' after ' + serializeText(hazards.texts)
    : '';
  const afterText =
    hazards.texts.length > 0 || eot.texts.length > 0 || consumed.texts.length > 0
      ? ' after ' + serializeText(hazards.texts.concat(eot.texts, consumed.texts))
      : '';

  if ((move.timesUsed === 1 && move.timesUsedWithMetronome === 1) || move.isZ) {
    const chance = computeKOChance(
      damage, defender.curHP() - hazards.damage, 0, 1, 1, defender.maxHP(), toxicCounter
    );
    if (chance === 1) {
      return {chance, n: 1, text: `guaranteed OHKO${hazardsText}`}; // eot wasn't considered
    } else if (chance > 0) {
      // note: still not accounting for EOT due to poor eot damage handling
      return {
        chance,
        n: 1,
        text: qualifier + Math.round(chance * 1000) / 10 + `% chance to OHKO${hazardsText}`,
      };
    }

    if (consumed.damage) {
      const endChance = computeKOChance(damage, defender.curHP() - consumed.damage + eot.damage, 0, 1, 1, defender.maxHP(), toxicCounter);
      if (endChance > 0) return {chance: endChance, n: 1,
        text: `${endChance === 1 ? 'guaranteed' : Math.round(endChance * 1000) / 10 + '% chance to'} KO after the first turn${afterText}`};
    }

    // Parental Bond's combined first + second hit only is accurate for chance to OHKO, for
    // multihit KOs its only approximated. We should be doing squashMultihit here instead of
    // pretending we ar emore accurate than we are, but just throwing on an qualifer should be
    // sufficient.
    if (damage.length === 256) {
      qualifier = 'approx. ';
      // damage = squashMultihit(gen, damage, move.hits, err);
    }

    for (let i = 2; i <= 4; i++) {
      const chance = computeKOChance(
        damage, defender.curHP() - hazards.damage - consumed.damage, eot.damage, i, 1, defender.maxHP(), toxicCounter
      );
      if (chance === 1) {
        return {chance, n: i, text: `${qualifier || 'guaranteed '}${i}HKO${afterText}`};
      } else if (chance > 0) {
        return {
          chance,
          n: i,
          text: qualifier + Math.round(chance * 1000) / 10 + `% chance to ${i}HKO${afterText}`,
        };
      }
    }

    for (let i = 5; i <= 9; i++) {
      if (
        predictTotal(damage[0], eot.damage, i, 1, toxicCounter, defender.maxHP()) >=
        defender.curHP() - hazards.damage - consumed.damage
      ) {
        return {chance: 1, n: i, text: `${qualifier || 'guaranteed '}${i}HKO${afterText}`};
      } else if (
        predictTotal(damage[damage.length - 1], eot.damage, i, 1, toxicCounter, defender.maxHP()) >=
        defender.curHP() - hazards.damage - consumed.damage
      ) {
        return {n: i, text: qualifier + `possible ${i}HKO${afterText}`};
      }
    }
  } else {
    const chance = computeKOChance(
      damage, defender.maxHP() - hazards.damage,
      eot.damage,
      move.hits || 1,
      move.timesUsed || 1,
      defender.maxHP(),
      toxicCounter
    );
    if (chance === 1) {
      return {
        chance,
        n: move.timesUsed,
        text: `${qualifier || 'guaranteed '}KO in ${move.timesUsed} turns${afterText}`,
      };
    } else if (chance > 0) {
      return {
        chance,
        n: move.timesUsed,
        text:
          qualifier +
          Math.round(chance * 1000) / 10 +
          `% chance to ${move.timesUsed}HKO${afterText}`,
      };
    }

    if (predictTotal(
      damage[0],
      eot.damage,
      move.hits,
      move.timesUsed,
      toxicCounter,
      defender.maxHP()
    ) >=
      defender.curHP() - hazards.damage
    ) {
      return {
        chance: 1,
        n: move.timesUsed,
        text: `${qualifier || 'guaranteed '}KO in ${move.timesUsed} turns${afterText}`,
      };
    } else if (
      predictTotal(
        damage[damage.length - 1],
        eot.damage,
        move.hits,
        move.timesUsed,
        toxicCounter,
        defender.maxHP()
      ) >=
      defender.curHP() - hazards.damage
    ) {
      return {
        n: move.timesUsed,
        text: qualifier + `possible KO in ${move.timesUsed} turns${afterText}`,
      };
    }
    return {n: move.timesUsed, text: qualifier + 'not a KO'};
  }

  return {chance: 0, n: 0, text: ''};
}

function combine(damage: Damage) {
  // Fixed Damage
  if (typeof damage === 'number') return [damage];
  // Standard Damage
  if (damage.length > 2) {
    if (damage[0] > damage[damage.length - 1]) damage = damage.slice().sort() as number[];
    return damage as number[];
  }
  // Fixed Parental Bond Damage
  if (typeof damage[0] === 'number' && typeof damage[1] === 'number') {
    return [damage[0] + damage[1]];
  }
  // Parental Bond Damage
  const d = damage as [number[], number[]];
  const combined = [];
  for (let i = 0; i < d[0].length; i++) { // eslint-disable-line
    for (let j = 0; j < d[1].length; j++) { // eslint-disable-line
      combined.push(d[0][i] + d[1][j]);
    }
  }
  return combined.sort();
}

const TRAPPING = [
  'Bind', 'Clamp', 'Fire Spin', 'Infestation', 'Magma Storm', 'Sand Tomb',
  'Thunder Cage', 'Whirlpool', 'Wrap', 'G-Max Sandblast', 'G-Max Centiferno',
];

export function getHazards(gen: Generation, defender: Pokemon, defenderSide: Side, field: Field) {
  let damage = 0;
  const texts: string[] = [];

  if (field.hasTerrain('Colosseum') && defender.hasAbility('Wonder Guard')) return {damage, texts};
  if (field.hasTerrain('Wasteland') || defender.hasItem('Heavy-Duty Boots')) {
    return {damage, texts};
  }
  if (field.hasTerrain('Corrosive') && isGrounded(defender, field) &&
      !defender.hasType('Poison', 'Steel') &&
      !defender.hasAbility('Immunity', 'Magic Guard', 'Pastel Veil', 'Poison Heal', 'Toxic Boost', 'Wonder Guard')) {
    const chart = gen.types.get(toID('Poison'))!.effectiveness;
    damage += Math.floor(defender.maxHP() * defender.types.reduce((v, t) => v * chart[t]!, 1) / 4);
    texts.push('Corrosive entry damage');
  }
  if ((defenderSide.isSR && !defender.hasAbility('Magic Guard', 'Mountaineer')) || (field.hasTerrain('Rocky', 'Cave') && defender.hasItem('Telluric Seed') && !defender.hasAbility('Magic Guard', 'Mountaineer'))) {
    var rockType = gen.types.get(toID(field.hasTerrain('Crystal Fire', 'Crystal Water', 'Crystal Grass', 'Crystal Psychic') ? field.terrain!.slice(8) : field.hasTerrain('Infernal', 'Superheated', "Dragon's Den") ? 'Fire' : field.hasTerrain('Corrupted Cave') ? 'Poison' : 'Rock'))!;
    var effectiveness = rockType.effectiveness[defender.types[0]]! *
        (defender.types[1] ? rockType.effectiveness[defender.types[1]] : 1)!;
    damage += Math.floor((effectiveness * defender.maxHP()) / 8);
    if (field.hasTerrain('Cave', 'Rocky')) {
        damage *= 2;
        texts.push(damage + ' damage Stealth Rock in ' + field.terrain);
    }
    else if (field.hasTerrain('Inverse')) {
        const inverse = defender.types.reduce((value, t) => value * (rockType.effectiveness[t] === 0 ? 2 : 1 / rockType.effectiveness[t]!), 1);
        damage = Math.floor(inverse * defender.maxHP() / 8);
        texts.push('inverse Stealth Rock');
    }
    else {
        texts.push(damage + ' Stealth Rock damage');
        ;
    }
}
  else if (defenderSide.isSR && !defender.hasAbility('Magic Guard', 'Mountaineer') && field.hasTerrain('Crystal Fire', 'Crystal Water', 'Crystal Grass', 'Crystal Psychic')) {
    if (field.hasTerrain('Crystal Fire')) {
        var rockType = gen.types.get(toID('fire'))!;
        var effectiveness = rockType.effectiveness[defender.types[0]]! *
            (defender.types[1] ? rockType.effectiveness[defender.types[1]] : 1)!;
        damage += Math.floor((effectiveness * defender.maxHP()) / 8);
        texts.push(damage + ' Stealth Rock (Fire) damage in ' + field.terrain);
    }
    else if (field.hasTerrain('Crystal Water')) {
        var rockType = gen.types.get(toID('water'))!;
        var effectiveness = rockType.effectiveness[defender.types[0]]! *
            (defender.types[1] ? rockType.effectiveness[defender.types[1]] : 1)!;
        damage += Math.floor((effectiveness * defender.maxHP()) / 8);
        texts.push(damage + ' Stealth Rock (Water) damage in ' + field.terrain);
    }
    else if (field.hasTerrain('Crystal Grass')) {
        var rockType = gen.types.get(toID('grass'))!;
        var effectiveness = rockType.effectiveness[defender.types[0]]! *
            (defender.types[1] ? rockType.effectiveness[defender.types[1]] : 1)!;
        damage += Math.floor((effectiveness * defender.maxHP()) / 8);
        texts.push(damage + ' Stealth Rock (Grass) damage in ' + field.terrain);
    }
    else {
        var rockType = gen.types.get(toID('psychic'))!;
        var effectiveness = rockType.effectiveness[defender.types[0]]! *
            (defender.types[1] ? rockType.effectiveness[defender.types[1]] : 1)!;
        damage += Math.floor((effectiveness * defender.maxHP()) / 8);
        texts.push(damage + ' Stealth Rock (Psychic) damage in ' + field.terrain);
    }
  }
  if (defenderSide.steelsurge && !defender.hasAbility('Magic Guard', 'Mountaineer')) {
    const steelType = gen.types.get('steel' as ID)!;
    const effectiveness =
      steelType.effectiveness[defender.types[0]]! *
      (defender.types[1] ? steelType.effectiveness[defender.types[1]]! : 1);
    damage += Math.floor((effectiveness * defender.maxHP()) / 8);
    texts.push('Steelsurge');
  }

  if (field.hasTerrain('Electric') && defenderSide.spikes && !defender.hasAbility('Magic Guard')) {
    const chart = gen.types.get(toID('Electric'))!.effectiveness;
    const effectiveness = defender.types.reduce((value, type) => value * chart[type]!, 1);
    damage += Math.floor(defender.maxHP() * effectiveness / [0, 8, 6, 4][defenderSide.spikes]);
    texts.push('electrified Spikes');
  } else
  if (!field.hasTerrain('Water', 'Murkwater') && ((!defender.hasType('Flying') && !defender.hasAbility('Magic Guard', 'Levitate') && !defender.hasItem('Air Balloon')) ||
        (!defender.hasType('Flying') && !defender.hasAbility('Magic Guard', 'Levitate') && defender.hasItem('Elemental Seed') && field.hasTerrain('Icy')))) {
        if ((defenderSide.spikes === 1) || (defenderSide.spikes === 0 && field.hasTerrain('Icy') && defender.hasItem('Elemental Seed'))) {
            damage += Math.floor(defender.maxHP() / 8);
            if (gen.num === 2) {
                texts.push('Spikes');
            }
            else {
                texts.push('1 layer of Spikes [' + damage + ']');
            }
        }
        else if (defenderSide.spikes === 2) {
            damage += Math.floor(defender.maxHP() / 6);
            texts.push('2 layers of Spikes [' + damage + ']');
        }
        else if (defenderSide.spikes === 3) {
            damage += Math.floor(defender.maxHP() / 4);
            texts.push('3 layers of Spikes [' + damage + ']');
        }
    }

  if (isNaN(damage)) {
    damage = 0;
  }

  return {damage, texts};
}

// Explicit second-quake event. It is never inferred from a single attack.
export function getCaveCollapse(defender: Pokemon, field: Field) {
  let damage = 0;
  const side = field.defenderSide;
  if (!field.hasTerrain('Cave') || !field.isCaveCollapse || side.isProtected ||
      defender.hasAbility('Bulletproof', 'Earth Eater', 'Rock Head')) return {damage, texts: [] as string[]};
  if (defender.hasAbility('Prism Armor', 'Solid Rock')) damage = Math.floor(defender.maxHP() / 3);
  else if (defender.hasAbility('Battle Armor', 'Shell Armor')) damage = Math.floor(defender.maxHP() / 2);
  else if (side.isEndure || defender.hasAbility('Stalwart') ||
      defender.hasAbility('Sturdy') && defender.curHP() === defender.maxHP()) damage = defender.curHP() - 1;
  else damage = defender.curHP();
  return {damage, texts: ['cave collapse']};
}

// Wasteland consumes these hazards once, after the first turn, not on entry.
export function getWastelandHazards(gen: Generation, defender: Pokemon, field: Field) {
  let damage = 0;
  const texts: string[] = [];
  const side = field.defenderSide;
  if (!field.hasTerrain('Wasteland') || defender.hasAbility('Magic Guard') || side.isSemiInvulnerable) return {damage, texts};
  if (isGrounded(defender, field)) {
    if (side.spikes) { damage += Math.floor(defender.maxHP() / 3) * side.spikes; texts.push('consumed Spikes'); }
    if (side.toxicSpikes && !defender.hasType('Poison', 'Steel')) {
      damage += Math.floor(defender.maxHP() / 8) * side.toxicSpikes;
      texts.push('consumed Toxic Spikes');
    }
  }
  if (side.isSR) {
    const rock = gen.types.get(toID('Rock'))!.effectiveness;
    damage += Math.floor(defender.maxHP() * defender.types.reduce((v, t) => v * rock[t]!, 1) / 4);
    texts.push('consumed Stealth Rock');
  }
  return {damage, texts};
}

export function getEndOfTurn(
  gen: Generation,
  attacker: Pokemon,
  defender: Pokemon,
  move: Move,
  field: Field
) {
  if (field.hasTerrain('Colosseum')) {
    if (attacker.hasAbility('Wonder Guard')) { attacker = attacker.clone(); attacker.ability = 'Magic Guard' as typeof attacker.ability; }
    if (defender.hasAbility('Wonder Guard')) { defender = defender.clone(); defender.ability = 'Magic Guard' as typeof defender.ability; }
  }
  let damage = 0;
  const texts = [];
  const eruption = field.hasTerrain('Superheated') && (attacker.hasAbility('Desolate Land') ||
    defender.hasAbility('Desolate Land') || move.named('Bulldoze', 'Earth Power', 'Earthquake',
    'Eruption', 'Fever Pitch', 'Lava Plume', 'Magma Drift', 'Magnitude', 'Precipice Blades', 'Nature Power'));
  if (eruption && !defender.hasType('Fire') && !field.defenderSide.isAquaRing &&
      !field.defenderSide.isEruptionProtected && !defender.hasAbility('Battle Armor', 'Blaze',
      'Flame Body', 'Flare Boost', 'Flash Fire', 'Magic Guard', 'Magma Armor', 'Prism Armor',
      'Shell Armor', 'Solid Rock', 'Sturdy', 'Water Bubble', 'Wonder Guard')) {
    const chart = gen.types.get(toID('Fire'))!.effectiveness;
    const effectiveness = defender.types.reduce((value, t) => value * chart[t]!, 1);
    damage -= Math.floor(defender.maxHP() * effectiveness * (field.defenderSide.isTarShot ? 2 : 1) /
      (defender.hasAbility('Thick Fat') ? 16 : 8));
    texts.push('volcanic eruption damage');
  }
  if ((field.terrain || '').startsWith('Flower Garden ') && (field.defenderSide.isIngrain || defender.hasItem('Synthetic Seed'))) {
    const divisor = field.hasTerrain('Flower Garden 4', 'Flower Garden 5') ? 4 : field.hasTerrain('Flower Garden 1') ? 16 : 8;
    damage += Math.floor(defender.maxHP() / divisor * (defender.hasItem('Big Root') ? 1.3 : 1));
    texts.push('Ingrain recovery');
  }

  if (field.defenderSide.isNightmare && defender.hasStatus('slp') && !defender.hasAbility('Magic Guard')) {
    damage -= Math.floor(defender.maxHP() / (field.hasTerrain('Haunted') ? 3 : 4)); texts.push('Nightmare');
  }
  if (field.hasTerrain('Deux Finalis') && defender.hasAbility('Gluttony', 'Purifying Salt', 'Soul Eater')) {damage += Math.floor(defender.maxHP() / 16); texts.push(defender.ability || 'field recovery');}
  if (field.hasTerrain('Bewitched Woods')) {
    if (defender.hasType('Grass') && isGrounded(defender, field)) {damage += Math.floor(defender.maxHP() / 16); texts.push('Bewitched Woods');}
    if (defender.hasItem('Magical Seed')) {damage += Math.floor(defender.maxHP() / 16); texts.push('Ingrain');}
    if (defender.hasStatus('slp') && !defender.hasAbility('Magic Guard')) {damage -= Math.floor(defender.maxHP() / 16); texts.push('corrupted dreams');}
  }
  if (field.hasTerrain('Haunted')) {
    if (defender.hasStatus('slp') && !defender.hasType('Ghost') && !defender.hasAbility('Magic Guard')) { damage -= Math.floor(defender.maxHP() / 16); texts.push('haunted dreams'); }
    if (defender.hasAbility('Soul Eater')) { damage += Math.floor(defender.maxHP() / 16); texts.push('Soul Eater'); }
  }
  if (field.hasTerrain('Dimensional') && field.defenderSide.isHealBlocked && !defender.hasAbility('Magic Guard')) {
    damage -= Math.floor(defender.maxHP() / 16); texts.push('Heal Block');
  }
  if (field.hasTerrain('Dimensional') && defender.hasStatus('slp') && !defender.hasAbility('Magic Guard')) {
    damage -= Math.floor(defender.maxHP() / 16); texts.push('corrupted dreams');
  }
  if (field.hasWeather('Shadow Sky') && !defender.hasType('Shadow') && !defender.hasAbility('Magic Guard')) {
    damage -= Math.floor(defender.maxHP() / (field.hasTerrain('Dimensional', 'Frozen Dimensional') ? 8 : 16)); texts.push('Shadow Sky');
  }
  if (attacker.hasAbility('World of Nightmares') && !defender.hasAbility('Magic Guard')) {
    damage -= Math.floor(defender.maxHP() * (field.defenderSide.nightmareTurns || 1) / (field.hasTerrain('New World') ? 16 : 32));
    texts.push('World of Nightmares (selected turn)');
  }

  if (field.defenderSide.isAquaRing && !field.hasTerrain('Desert') && !(field.hasTerrain('Murkwater') && defender.hasItem('Elemental Seed'))) {
    damage += Math.floor(defender.maxHP() / (field.hasTerrain('Misty', 'Water', 'Underwater', 'Swamp') ? 8 : 16)) * (field.hasTerrain('Corrosive Mist') && !defender.hasType('Poison', 'Steel') ? -1 : 1);
    texts.push('Aqua Ring recovery');
  }
  if (field.hasTerrain('Burning', 'Infernal') && isGrounded(defender, field) && !defender.hasType('Fire') &&
      !field.defenderSide.isAquaRing && !defender.hasAbility('Magic Guard', 'Flame Body', 'Flare Boost',
        'Flash Fire', 'Heatproof', 'Magma Armor', 'Water Bubble', 'Water Veil', 'Well-Baked Body')) {
    const chart = gen.types.get(toID('Fire'))!.effectiveness;
    const effectiveness = defender.types.reduce((value, type) => value * chart[type]!, 1);
    const multiplier = field.defenderSide.isTarShot || defender.hasAbility('Fluffy', 'Grass Pelt', 'Ice Body', 'Leaf Guard') ? 2 : 1;
    damage -= Math.floor(defender.maxHP() * effectiveness * multiplier / 8);
    texts.push('Volcanic Field damage');
  }

  if ((field.hasTerrain('Water', 'Murkwater') && defender.hasItem('Elemental Seed')) || (field.hasTerrain('Grassy') && defender.hasItem('Elemental Seed'))) {
    damage += Math.floor(defender.maxHP() / (field.hasTerrain('Grassy', 'Water') ? 8 : 16));
    texts.push(damage + ' ' + defender.item + ' recovery in ' + field.terrain);
  }
  else if ((field.hasTerrain('Misty') && !field.hasWeather('Rain', 'Heavy Rain', 'Harsh Sunshine') && defender.hasAbility('Dry Skin')) ||
      (field.hasTerrain('Forest') && defender.hasAbility('Sap Sipper')) || (field.hasTerrain('Short-Circuit 0.5', 'Short-Circuit 0.8', 'Short-Circuit 1.2', 'Short-Circuit 1.5', 'Short-Circuit 2') && defender.hasAbility('Volt Absorb'))) {
      damage += Math.floor(defender.maxHP() / 16);
      if (defender.hasStatus('slp') && field.hasTerrain('Rainbow')) {
          texts.push(damage + 'hp recovery while asleep in Rainbow Field');
      }
      else {
          texts.push(damage + ' ' + defender.ability + ' in ' + field.terrain);
      }
  }
  else if ((field.hasTerrain('Corrosive Mist') || !field.hasWeather('Rain', 'Heavy Rain', 'Harsh Sunshine')) && defender.hasAbility('DrySkin') && defender.hasType('Poison')) {
      damage += Math.floor(defender.maxHP() / 8);
      texts.push(damage + 'hp recovery in Corrosive Mist');
  }
  if (field.hasTerrain('Murkwater') && isGrounded(defender, field)) {
    if (!defender.hasType('Poison', 'Steel') && !field.defenderSide.isPastelVeil &&
        !defender.hasAbility('Immunity', 'Magic Guard', 'Pastel Veil', 'Poison Heal', 'Surge Surfer', 'Toxic Boost', 'Wonder Guard')) {
      const chart = gen.types.get(toID('Poison'))!.effectiveness;
      const effectiveness = defender.types.reduce((value, type) => value * chart[type]!, 1);
      const multiplier = (defender.hasAbility('Dry Skin', 'Flame Body', 'Magma Armor', 'Water Absorb') ? 2 : 1) *
        (field.defenderSide.isDiving ? 4 : 1);
      damage -= Math.floor(defender.maxHP() * effectiveness * multiplier / 8);
      texts.push('Murkwater field damage');
    }
    if (defender.hasAbility('Poison Heal') ||
        (defender.hasType('Poison') && defender.hasAbility('Dry Skin', 'Water Absorb'))) {
      damage += Math.floor(defender.maxHP() / 8);
      texts.push('Murkwater ability recovery');
    }
  }
  if (field.hasTerrain('Corrosive Mist') && defender.hasAbility('Dry Skin')) {
    if (defender.hasType('Poison')) damage += Math.floor(defender.maxHP() / 8);
    else if (!defender.hasType('Steel')) damage -= Math.floor(defender.maxHP() / 8);
    texts.push('Corrosive Mist Dry Skin');
  }
  if (field.hasTerrain('Corrosive Mist') && defender.hasAbility('Poison Heal') && !defender.hasStatus('psn', 'tox')) {
    damage += Math.floor(defender.maxHP() / 8);
    texts.push('Poison Heal recovery');
  }
  if (field.hasTerrain('Water') && isGrounded(defender, field) && defender.hasAbility('Dry Skin', 'Water Absorb')) {
    damage += Math.floor(defender.maxHP() / 16);
    texts.push('Water Surface recovery');
  }
  if (field.hasTerrain('Underwater')) {
    const water = gen.types.get(toID('Water'))!.effectiveness;
    const effectiveness = defender.types.reduce((v, t) => v * water[t]!, 1);
    if (effectiveness > 1 && !defender.hasAbility('Dry Skin', 'Magic Guard', 'Storm Drain', 'Swift Swim')) {
      damage -= Math.floor(defender.maxHP() * effectiveness * (defender.hasAbility('Flame Body', 'Magma Armor') ? 2 : 1) / 8);
      texts.push('Underwater field damage');
    }
    if (defender.hasAbility('Dry Skin', 'Water Absorb')) {
      damage += Math.floor(defender.maxHP() / 16);
      texts.push('Underwater recovery');
    }
  }
  if (field.hasTerrain('Swamp')) {
    if (defender.hasAbility('Dry Skin')) {
      damage += Math.floor(defender.maxHP() / 16);
      texts.push('Swamp Dry Skin recovery');
    }
    if ((defender.hasStatus('slp') || defender.hasAbility('Comatose')) && !defender.hasAbility('Magic Guard')) {
      damage -= Math.floor(defender.maxHP() / (field.defenderSide.isTrapped || TRAPPING.includes(move.name) ? 8 : 16));
      texts.push('Swamp sleep damage');
    }
  }
  if ((field.hasTerrain('Rainbow') || field.overlay === 'Rainbow') && (defender.hasStatus('slp') || defender.hasAbility('Comatose'))) {
    damage += Math.floor(defender.maxHP() / 16);
    texts.push('Rainbow sleep recovery');
  }
  if ((field.hasTerrain('Electric') || field.overlay === 'Electric') && defender.hasAbility('Volt Absorb')) {
    damage += Math.floor(defender.maxHP() / 16);
    texts.push('Volt Absorb recovery');
  }
  if (field.hasTerrain('Forest') && attacker.hasAbility('Wildfire') && !defender.hasAbility('Magic Guard')) {
    damage -= Math.floor(defender.maxHP() / 6); texts.push('Wildfire ability damage');
  }
  if (field.hasTerrain('Corrosive')) {
    if (isGrounded(defender, field) && defender.hasStatus('slp') &&
        !defender.hasType('Poison', 'Steel') &&
        !defender.hasAbility('Magic Guard', 'Immunity', 'Pastel Veil', 'Poison Heal', 'Toxic Boost', 'Wonder Guard')) {
      damage -= Math.floor(defender.maxHP() / 16); texts.push('Corrosive sleep damage');
    }
    if (defender.hasAbility('Grass Pelt')) {
      damage -= Math.floor(defender.maxHP() / 8); texts.push('withering Grass Pelt');
    }
    if (isGrounded(defender, field) && defender.hasAbility('Poison Heal')) {
      damage += Math.floor(defender.maxHP() / 16); texts.push('Corrosive recovery');
    }
  }
  if (field.hasTerrain('Desert')) {
    if (defender.hasAbility('Earth Eater')) { damage += Math.floor(defender.maxHP() / 16); texts.push('Earth Eater recovery'); }
    if (defender.hasAbility('Dry Skin')) { damage -= Math.floor(defender.maxHP() / 8); texts.push('Desert Dry Skin damage'); }
    if (field.hasWeather('Sun', 'Harsh Sunshine') && defender.hasType('Grass', 'Water') &&
        !defender.hasItem('Utility Umbrella') && !defender.hasAbility('Chlorophyll', 'Mega Sol', 'Solar Power', 'Magic Guard')) {
      damage -= Math.floor(defender.maxHP() / 8); texts.push('Desert sunlight damage');
    }
  }
  if (field.hasWeather('Sun', 'Harsh Sunshine')) {
    if (defender.hasAbility('Dry Skin', 'Solar Power')) {
      damage -= Math.floor(defender.maxHP() / 8);
      texts.push(defender.ability + ' damage');
    }
  } else if (field.hasWeather('Rain', 'Heavy Rain')) {
    if (defender.hasAbility('Dry Skin')) {
      damage += Math.floor(defender.maxHP() / 8);
      texts.push('Dry Skin recovery');
    } else if (defender.hasAbility('Rain Dish')) {
      damage += Math.floor(defender.maxHP() / 16);
      texts.push('Rain Dish recovery');
    }
  } else if (field.hasWeather('Sand')) {
    if (
      !defender.hasType('Rock', 'Ground', 'Steel') &&
      !defender.hasAbility('Magic Guard', 'Overcoat', 'Sand Force', 'Sand Rush', 'Sand Veil') &&
      !defender.hasItem('Safety Goggles')
    ) {
      damage -= Math.floor(defender.maxHP() / (gen.num === 2 || field.hasTerrain('Desert') ? 8 : 16));
      texts.push('sandstorm damage');
    }
  } else if (field.hasWeather('Hail')) {
    if (!defender.hasType('Ice') && !defender.hasAbility('Ice Body', 'Magic Guard', 'Overcoat', 'Snow Cloak') && !defender.hasItem('Safety Goggles')) {
      damage -= Math.floor(defender.maxHP() / (field.hasTerrain('Frozen Dimensional') ? 8 : 16));
      texts.push('hail damage');
    }
  }
  if (defender.hasAbility('Ice Body') && (field.hasWeather('Hail', 'Snow') || field.hasTerrain('Icy', 'Snowy Mt', 'Frozen Dimensional'))) {
    damage += Math.floor(defender.maxHP() / 16);
    texts.push('Ice Body recovery');
  }

  if (field.hasTerrain('Corrupted Cave')) {
    if (defender.hasAbility('Poison Heal')) { damage += Math.floor(defender.maxHP() / 8); texts.push('corruption Poison Heal'); }
    if (defender.hasAbility('Dry Skin')) {
      if (defender.hasType('Poison')) damage += Math.floor(defender.maxHP() / 8);
      else if (!defender.hasType('Steel')) damage -= Math.floor(defender.maxHP() / 8);
    }
    if (defender.hasAbility('Flower Veil', 'Grass Pelt', 'Leaf Guard')) damage -= Math.floor(defender.maxHP() / 8);
    if (field.defenderSide.isIngrain) {
      damage += Math.floor(defender.maxHP() / 16) * (defender.hasType('Poison', 'Steel') ? 1 : -1);
      texts.push('corrupted Ingrain');
    }
  }
  const loseItem = move.named('Knock Off') && !defender.hasAbility('Sticky Hold');
  if (defender.hasItem('Leftovers') && !loseItem) {
    damage += Math.floor(defender.maxHP() / 16);
    texts.push('Leftovers recovery');
  } else if (defender.hasItem('Black Sludge') && !loseItem) {
    if (defender.hasType('Poison')) {
      damage += Math.floor(defender.maxHP() / (field.hasTerrain('Corrupted Cave') ? 8 : 16));
      texts.push('Black Sludge recovery');
    } else if (!defender.hasAbility('Magic Guard', 'Klutz')) {
      damage -= Math.floor(defender.maxHP() / (field.hasTerrain('Corrupted Cave') ? 4 : 8));
      texts.push('Black Sludge damage');
    }
  } else if (defender.hasItem('Sticky Barb')) {
    damage -= Math.floor(defender.maxHP() / 8);
    texts.push('Sticky Barb damage');
  }

  if (field.defenderSide.isSeeded && !eruption) {
    if (!defender.hasAbility('Magic Guard')) {
      if (field.hasTerrain('Wasteland')) {
          damage -= Math.floor(defender.maxHP() / 4);
          texts.push(damage + ' boosted Leech Seed damage');
      }
      else {
          damage -= Math.floor(defender.maxHP() / (gen.num >= 2 ? 8 : 16));
          texts.push(damage + ' Leech Seed damage');
      }
  }
  }

  if (field.attackerSide.isSeeded && !eruption && !attacker.hasAbility('Magic Guard')) {
    if (attacker.hasAbility('Liquid Ooze')) {
      if (defender.hasAbility('Magic Guard')) { /* immune to indirect damage */ }
      else if (field.hasTerrain('Wasteland')) {
          damage -= Math.floor(attacker.maxHP() / 4) * 2;
          texts.push('Liquid Ooze damage');
      }
      else if (field.hasTerrain('Murkwater', 'Corrupted Cave')) {
          damage -= (Math.floor(attacker.maxHP() / 4));
          texts.push(damage + ' Liquid Ooze damage in' + field.terrain);
      }
      else {
          damage -= Math.floor(attacker.maxHP() / (gen.num >= 2 ? 8 : 16));
          texts.push(damage + ' Liquid Ooze damage');
      }
      }
      else if (field.hasTerrain('Wasteland')) {
          damage += Math.floor(attacker.maxHP() / 4);
          texts.push('boosted Leech Seed recovery in Wasteland');
      }
      else {
          damage += Math.floor(Math.floor(attacker.maxHP() / (gen.num >= 2 ? 8 : 16)) * (field.hasTerrain('Grassy') ? 1.3 : 1));
          texts.push(damage + ' Leech Seed recovery');
      }
  }

  if (field.hasTerrain('Grassy') && defender.hasAbility('Sap Sipper')) {
    damage += Math.floor(defender.maxHP() / 16);
    texts.push('Sap Sipper recovery');
  }
  if (field.hasTerrain('Grassy') || field.overlay === 'Grassy') {
    if (isGrounded(defender, field)) {
      damage += Math.floor(defender.maxHP() / 16);
      texts.push('Grassy Terrain recovery');
    }
  }

  if (field.hasTerrain('Wasteland') && isGrounded(defender, field) && defender.hasAbility('Poison Heal') && !defender.hasStatus('psn', 'tox')) {
    damage += Math.floor(defender.maxHP() / 8);
    texts.push('Poison Heal recovery');
  }
  if (defender.hasStatus('psn') && !(field.hasTerrain('Corrosive') && isGrounded(defender, field) && defender.hasAbility('Poison Heal'))) {
    if (defender.hasAbility('Poison Heal')) {
      if (field.hasTerrain('Corrosive')) {
          damage += Math.floor(defender.maxHP() / 4);
      }
      else {
          damage += Math.floor(defender.maxHP() / 8);
      }
      texts.push(damage + ' Poison Heal recovery');
    } else if (!defender.hasAbility('Magic Guard')) {
      damage -= Math.floor(defender.maxHP() / (gen.num === 1 ? 16 : 8));
      texts.push('poison damage');
    }
  } else if (defender.hasStatus('tox') && !(field.hasTerrain('Corrosive') && isGrounded(defender, field) && defender.hasAbility('Poison Heal'))) {
    if (defender.hasAbility('Poison Heal')) {
      damage += Math.floor(defender.maxHP() / 8);
      texts.push('Poison Heal');
    } else if (!defender.hasAbility('Magic Guard')) {
      texts.push('toxic damage');
    }
  } else if (defender.hasStatus('brn')) {
    if (!defender.hasAbility('Magic Guard')) {
      const divisor = field.hasTerrain('Icy') ? 32 : (gen.num === 1 || gen.num > 6 ? 16 : 8);
      damage -= Math.floor(defender.maxHP() / (divisor * (defender.hasAbility('Heatproof') ? 2 : 1)));
      texts.push('burn damage');
    }
  } else if (
    (defender.hasStatus('slp') || defender.hasAbility('Comatose')) &&
    attacker.hasAbility('Bad Dreams') && !field.hasTerrain('Rainbow') && field.overlay !== 'Rainbow' &&
    !defender.hasAbility('Magic Guard')
  ) {
    damage -= Math.floor(defender.maxHP() / (field.hasTerrain('Infernal') ? 4 : 8));
    texts.push('Bad Dreams');
  }

  if (!defender.hasAbility('Magic Guard') && (TRAPPING.includes(move.name) || (field.hasTerrain('Desert') && defender.hasItem('Telluric Seed')))) {
    if ((field.hasTerrain('Electric') && move.named('Thunder Cage')) || (field.hasTerrain('Burning', 'Haunted') && move.named('Fire Spin')) || (field.hasTerrain('Burning') && defender.hasItem('Elemental Seed')) || (field.hasTerrain('Desert') && defender.hasItem('Telluric Seed')) || (field.hasTerrain('Desert') && move.named('Sand Tomb')) || (field.hasTerrain('Forest') && move.named('Infestation')) || (field.hasTerrain('Dragon\'s Den') && move.named('Magma Storm')) || (field.hasTerrain('Water', 'Underwater') && move.named('Whirlpool'))) {
      damage -= Math.floor(defender.maxHP() / 6);
      texts.push(damage + ' ' + move.name + ' trapping damage in ' + field.terrain);
    }
    else if (move.named('Infestation') && field.hasTerrain('Flower Garden 3', 'Flower Garden 4', 'Flower Garden 5')) {
      if (field.hasTerrain('Flower Garden 3')) {
          damage -= Math.floor(defender.maxHP() / 6);
          texts.push(damage + ' ' + move.name + ' trapping damage in ' + field.terrain);
      }
      else if (field.hasTerrain('Flower Garden 4')) {
          damage -= Math.floor(defender.maxHP() / 4);
          texts.push(damage + ' ' + move.name + ' trapping damage in ' + field.terrain);
      }
      else if (field.hasTerrain('Flower Garden 5')) {
          damage -= Math.floor(defender.maxHP() / 3);
          texts.push(damage + ' ' + move.name + ' trapping damage in ' + field.terrain);
      }
    }
    else if (attacker.hasItem('Binding Band')) {
      damage -= gen.num > 5 ? Math.floor(defender.maxHP() / 6) : Math.floor(defender.maxHP() / 8);
      texts.push('trapping damage');
    } else {
      damage -= gen.num > 5 ? Math.floor(defender.maxHP() / 8) : Math.floor(defender.maxHP() / 16);
      texts.push('trapping damage');
    }
  }
  if (defender.isSaltCure && !defender.hasAbility('Magic Guard')) {
    const isWaterOrSteel = defender.hasType('Water', 'Steel') ||
      (defender.teraType && ['Water', 'Steel'].includes(defender.teraType));
    damage -= Math.floor(defender.maxHP() / (isWaterOrSteel || field.hasTerrain('Deux Finalis') ? 4 : 8));
    texts.push('Salt Cure');
  }
  if (!defender.hasType('Fire') && !defender.hasAbility('Magic Guard') &&
      (move.named('Fire Pledge (Grass Pledge Boosted)', 'Grass Pledge (Fire Pledge Boosted)'))) {
    damage -= Math.floor(defender.maxHP() / 8);
    texts.push('Sea of Fire damage');
  }

  if (!defender.hasAbility('Magic Guard') && !defender.hasType('Grass') &&
      (field.defenderSide.vinelash || move.named('G-Max Vine Lash'))) {
    damage -= Math.floor(defender.maxHP() / 6);
    texts.push('Vine Lash damage');
  }

  if (!defender.hasAbility('Magic Guard') && !defender.hasType('Fire') &&
      (field.defenderSide.wildfire || move.named('G-Max Wildfire'))) {
    damage -= Math.floor(defender.maxHP() / 6);
    texts.push('Wildfire damage');
  }

  if (!defender.hasAbility('Magic Guard') && !defender.hasType('Water') &&
      (field.defenderSide.cannonade || move.named('G-Max Cannonade'))) {
    damage -= Math.floor(defender.maxHP() / 6);
    texts.push('Cannonade damage');
  }

  if (!defender.hasAbility('Magic Guard') && !defender.hasType('Rock') &&
      (field.defenderSide.volcalith || move.named('G-Max Volcalith'))) {
    damage -= Math.floor(defender.maxHP() / 6);
    texts.push('Volcalith damage');
  }

  return {damage, texts};
}

function computeKOChance(
  damage: number[],
  hp: number,
  eot: number,
  hits: number,
  timesUsed: number,
  maxHP: number,
  toxicCounter: number
) {
  const n = damage.length;
  if (hits === 1) {
    for (let i = 0; i < n; i++) {
      if (damage[n - 1] < hp) return 0;
      if (damage[i] >= hp) {
        return (n - i) / n;
      }
    }
  }
  let toxicDamage = 0;
  if (toxicCounter > 0) {
    toxicDamage = Math.floor((toxicCounter * maxHP) / 16);
    toxicCounter++;
  }
  let sum = 0;
  let lastc = 0;
  for (let i = 0; i < n; i++) {
    let c;
    if (i === 0 || damage[i] !== damage[i - 1]) {
      c = computeKOChance(
        damage,
        hp - damage[i] + eot - toxicDamage,
        eot,
        hits - 1,
        timesUsed,
        maxHP,
        toxicCounter
      );
    } else {
      c = lastc;
    }
    if (c === 1) {
      sum += n - i;
      break;
    } else {
      sum += c;
    }
    lastc = c;
  }
  return sum / n;
}

function predictTotal(
  damage: number,
  eot: number,
  hits: number,
  timesUsed: number,
  toxicCounter: number,
  maxHP: number
) {
  let toxicDamage = 0;
  if (toxicCounter > 0) {
    for (let i = 0; i < hits - 1; i++) {
      toxicDamage += Math.floor(((toxicCounter + i) * maxHP) / 16);
    }
  }
  let total = 0;
  if (hits > 1 && timesUsed === 1) {
    total = damage * hits - eot * (hits - 1) + toxicDamage;
  } else {
    total = damage - eot * (hits - 1) + toxicDamage;
  }
  return total;
}

function squashMultihit(gen: Generation, d: number[], hits: number, err = true) {
  if (d.length === 1) {
    return [d[0] * hits];
  } else if (gen.num === 1) {
    const r = [];
    for (let i = 0; i < d.length; i++) {
      r[i] = d[i] * hits;
    }
    return r;
  } else if (d.length === 16) {
    switch (hits) {
    case 2:
      return [
        2 * d[0], d[2] + d[3], d[4] + d[4], d[4] + d[5], d[5] + d[6], d[6] + d[6],
        d[6] + d[7], d[7] + d[7], d[8] + d[8], d[8] + d[9], d[9] + d[9], d[9] + d[10],
        d[10] + d[11], d[11] + d[11], d[12] + d[13], 2 * d[15],
      ];
    case 3:
      return [
        3 * d[0], d[3] + d[3] + d[4], d[4] + d[4] + d[5], d[5] + d[5] + d[6],
        d[5] + d[6] + d[6], d[6] + d[6] + d[7], d[6] + d[7] + d[7], d[7] + d[7] + d[8],
        d[7] + d[8] + d[8], d[8] + d[8] + d[9], d[8] + d[9] + d[9], d[9] + d[9] + d[10],
        d[9] + d[10] + d[10], d[10] + d[11] + d[11], d[11] + d[12] + d[12], 3 * d[15],
      ];
    case 4:
      return [
        4 * d[0], 4 * d[4], d[4] + d[5] + d[5] + d[5], d[5] + d[5] + d[6] + d[6],
        4 * d[6], d[6] + d[6] + d[7] + d[7], 4 * d[7], d[7] + d[7] + d[7] + d[8],
        d[7] + d[8] + d[8] + d[8], 4 * d[8], d[8] + d[8] + d[9] + d[9], 4 * d[9],
        d[9] + d[9] + d[10] + d[10], d[10] + d[10] + d[10] + d[11], 4 * d[11], 4 * d[15],
      ];
    case 5:
      return [
        5 * d[0], d[4] + d[4] + d[4] + d[5] + d[5], d[5] + d[5] + d[5] + d[5] + d[6],
        d[5] + d[6] + d[6] + d[6] + d[6], d[6] + d[6] + d[6] + d[6] + d[7],
        d[6] + d[6] + d[7] + d[7] + d[7], 5 * d[7], d[7] + d[7] + d[7] + d[8] + d[8],
        d[7] + d[7] + d[8] + d[8] + d[8], 5 * d[8], d[8] + d[8] + d[8] + d[9] + d[9],
        d[8] + d[9] + d[9] + d[9] + d[9], d[9] + d[9] + d[9] + d[9] + d[10],
        d[9] + d[10] + d[10] + d[10] + d[10], d[10] + d[10] + d[11] + d[11] + d[11], 5 * d[15],
      ];
    case 10:
      return [
        10 * d[0], 10 * d[4], 3 * d[4] + 7 * d[5], 5 * d[5] + 5 * d[6], 10 * d[6],
        5 * d[6] + 5 * d[7], 10 * d[7], 7 * d[7] + 3 * d[8], 3 * d[7] + 7 * d[8], 10 * d[8],
        5 * d[8] + 5 * d[9], 4 * d[9], 5 * d[9] + 5 * d[10], 7 * d[10] + 3 * d[11], 10 * d[11],
        10 * d[15],
      ];
    default:
      error(err, `Unexpected # of hits: ${hits}`);
      return d;
    }
  } else if (d.length === 39) {
    switch (hits) {
    case 2:
      return [
        2 * d[0], 2 * d[7], 2 * d[10], 2 * d[12], 2 * d[14], d[15] + d[16],
        2 * d[17], d[18] + d[19], d[19] + d[20], 2 * d[21], d[22] + d[23],
        2 * d[24], 2 * d[26], 2 * d[28], 2 * d[31], 2 * d[38],
      ];
    case 3:
      return [
        3 * d[0], 3 * d[9], 3 * d[12], 3 * d[13], 3 * d[15], 3 * d[16],
        3 * d[17], 3 * d[18], 3 * d[20], 3 * d[21], 3 * d[22], 3 * d[23],
        3 * d[25], 3 * d[26], 3 * d[29], 3 * d[38],
      ];
    case 4:
      return [
        4 * d[0], 2 * d[10] + 2 * d[11], 4 * d[13], 4 * d[14], 2 * d[15] + 2 * d[16],
        2 * d[16] + 2 * d[17], 2 * d[17] + 2 * d[18], 2 * d[18] + 2 * d[19],
        2 * d[19] + 2 * d[20], 2 * d[20] + 2 * d[21], 2 * d[21] + 2 * d[22],
        2 * d[22] + 2 * d[23], 4 * d[24], 4 * d[25], 2 * d[27] + 2 * d[28], 4 * d[38],
      ];
    case 5:
      return [
        5 * d[0], 5 * d[11], 5 * d[13], 5 * d[15], 5 * d[16], 5 * d[17],
        5 * d[18], 5 * d[19], 5 * d[19], 5 * d[20], 5 * d[21], 5 * d[22],
        5 * d[23], 5 * d[25], 5 * d[27], 5 * d[38],
      ];
    case 10:
      return [
        10 * d[0], 10 * d[11], 10 * d[13], 10 * d[15], 10 * d[16], 10 * d[17],
        10 * d[18], 10 * d[19], 10 * d[19], 10 * d[20], 10 * d[21], 10 * d[22],
        10 * d[23], 10 * d[25], 10 * d[27], 10 * d[38],
      ];
    default:
      error(err, `Unexpected # of hits: ${hits}`);
      return d;
    }
  } else if (d.length === 256) {
    if (hits > 1) {
      error(err, `Unexpected # of hits for Parental Bond: ${hits}`);
    }
    // FIXME: Come up with a better Parental Bond approximation
    const r: number[] = [];
    for (let i = 0; i < 16; i++) {
      let val = 0;
      for (let j = 0; j < 16; j++) {
        val += d[i + j];
      }
      r[i] = Math.round(val / 16);
    }
    return r;
  } else {
    error(err, `Unexpected # of possible damage values: ${d.length}`);
    return d;
  }
}

function buildDescription(description: RawDesc, attacker: Pokemon, defender: Pokemon) {
  const [attackerLevel, defenderLevel] = getDescriptionLevels(attacker, defender);
  let output = '';
  if (description.attackBoost) {
    if (description.attackBoost > 0) {
      output += '+';
    }
    output += description.attackBoost + ' ';
  }
  output = appendIfSet(output, attackerLevel);
  output = appendIfSet(output, description.attackEVs);
  output = appendIfSet(output, description.attackerItem);
  output = appendIfSet(output, description.attackerAbility);
  output = appendIfSet(output, description.rivalry);
  if (description.isBurned) {
    output += 'burned ';
  }
  if (description.alliesFainted) {
    output += Math.min(5, description.alliesFainted) +
      ` ${description.alliesFainted === 1 ? 'ally' : 'allies'} fainted `;
  }
  if (description.attackerTera) {
    output += `Tera ${description.attackerTera} `;
  }
  if (description.isBeadsOfRuin) {
    output += 'Beads of Ruin ';
  }
  if (description.isSwordOfRuin) {
    output += 'Sword of Ruin ';
  }
  output += description.attackerName + ' ';
  if (description.isHelpingHand) {
    output += 'Helping Hand ';
  }
  if (description.isFlowerGiftAttacker) {
    output += ' with an ally\'s Flower Gift ';
  }
  if (description.isBattery) {
    output += ' Battery boosted ';
  }
  if (description.isPowerSpot) {
    output += ' Power Spot boosted ';
  }
  if (description.isSwitching) {
    output += ' switching boosted ';
  }
  output += description.moveName + ' ';
  if (description.moveBP && description.moveType) {
    output += '(' + description.moveBP + ' BP ' + description.moveType + ') ';
  } else if (description.moveBP) {
    output += '(' + description.moveBP + ' BP) ';
  } else if (description.moveType) {
    output += '(' + description.moveType + ') ';
  }
  if (description.hits) {
    output += '(' + description.hits + ' hits) ';
  }
  output = appendIfSet(output, description.moveTurns);
  output += 'vs. ';
  if (description.defenseBoost) {
    if (description.defenseBoost > 0) {
      output += '+';
    }
    output += description.defenseBoost + ' ';
  }
  output = appendIfSet(output, defenderLevel);
  output = appendIfSet(output, description.HPEVs);
  if (description.defenseEVs) {
    output += '/ ' + description.defenseEVs + ' ';
  }
  output = appendIfSet(output, description.defenderItem);
  output = appendIfSet(output, description.defenderAbility);
  if (description.isTabletsOfRuin) {
    output += 'Tablets of Ruin ';
  }
  if (description.isVesselOfRuin) {
    output += 'Vessel of Ruin ';
  }
  if (description.isProtected) {
    output += 'protected ';
  }
  if (description.isDefenderDynamaxed) {
    output += 'Dynamax ';
  }
  if (description.defenderTera) {
    output += `Tera ${description.defenderTera} `;
  }
  output += description.defenderName;
  if (description.weather && description.terrain) {
    // do nothing
  } else if (description.weather) {
    output += ' in ' + description.weather;
  } else if (description.terrain) {
    output += ' in ' + description.terrain + ' Terrain';
  }
  if (description.isReflect) {
    output += ' through Reflect';
  } else if (description.isLightScreen) {
    output += ' through Light Screen';
  }
  if (description.isFlowerGiftDefender) {
    output += ' with an ally\'s Flower Gift';
  }
  if (description.isFieldTransition) output += ' with field transition';
  if (description.isShelter) output += ' through Shelter';
  if (description.isFriendGuard) {
    output += ' with an ally\'s Friend Guard';
  }
  if (description.isAuroraVeil) {
    output += ' with an ally\'s Aurora Veil';
  }
  if (description.isCritical) {
    output += ' on a critical hit';
  }
  if (description.isWonderRoom) {
    output += ' in Wonder Room';
  }
  return output;
}

function getDescriptionLevels(attacker: Pokemon, defender: Pokemon) {
  if (attacker.level !== defender.level) {
    return [
      attacker.level === 100 ? '' : `Lvl ${attacker.level}`,
      defender.level === 100 ? '' : `Lvl ${defender.level}`,
    ];
  }
  // There's an argument for showing any level thats not 100, but VGC and LC players
  // probably would rather not see level cruft in their calcs
  const elide = [100, 50, 5].includes(attacker.level);
  const level = elide ? '' : `Lvl ${attacker.level}`;
  return [level, level];
}

function serializeText(arr: string[]) {
  if (arr.length === 0) {
    return '';
  } else if (arr.length === 1) {
    return arr[0];
  } else if (arr.length === 2) {
    return arr[0] + ' and ' + arr[1];
  } else {
    let text = '';
    for (let i = 0; i < arr.length - 1; i++) {
      text += arr[i] + ', ';
    }
    return text + 'and ' + arr[arr.length - 1];
  }
}

function appendIfSet(str: string, toAppend?: string) {
  return toAppend ? `${str}${toAppend} ` : str;
}

function toDisplay(notation: string, a: number, b: number, f = 1) {
  return notation === '%' ? Math.floor((a * (1000 / f)) / b) / 10 : Math.floor((a * (48 / f)) / b);
}
