import {State} from './state';
import {GameType, Weather, Terrain, TypeName} from './data/interface';

export class Field implements State.Field {
  isFieldTransition: boolean;
  concertHype: number;
  feverPitchVolume: number;
  gameType: GameType;
  weather?: Weather;
  terrain?: Terrain;
    overlay?: 'Electric' | 'Grassy' | 'Misty' | 'Psychic' | 'Rainbow';
    highStrikerRoll?: number;
  rainbowType?: import('./data/interface').TypeName;
  isMagicRoom: boolean;
  isWonderRoom: boolean;
  isTargetingAlly?: boolean;
  isGravity: boolean;
  isCaveCollapse: boolean;
  isAuraBreak?: boolean;
  isFairyAura?: boolean;
  isDarkAura?: boolean;
  isBeadsOfRuin?: boolean;
  isSwordOfRuin?: boolean;
  isTabletsOfRuin?: boolean;
  isVesselOfRuin?: boolean;
  attackerSide: Side;
  defenderSide: Side;

  constructor(field: Partial<State.Field> = {}) {
    this.isFieldTransition = !!field.isFieldTransition;
    this.concertHype = Math.max(0, Math.min(3, field.concertHype ?? 1));
    this.feverPitchVolume = Math.max(5, Math.min(11, Math.floor(field.feverPitchVolume ?? 8)));
    this.gameType = field.gameType || 'Singles';
    this.terrain = field.terrain;
    this.overlay = field.overlay;
    this.highStrikerRoll = field.highStrikerRoll;
    this.rainbowType = field.rainbowType;
    this.weather = field.weather;
    this.isMagicRoom = !!field.isMagicRoom;
    this.isWonderRoom = !!field.isWonderRoom;
    this.isTargetingAlly = !!field.isTargetingAlly;
    this.isGravity = !!field.isGravity;
    this.isCaveCollapse = !!field.isCaveCollapse;
    this.isAuraBreak = field.isAuraBreak || false;
    this.isFairyAura = field.isFairyAura || false;
    this.isDarkAura = field.isDarkAura || false;
    this.isBeadsOfRuin = field.isBeadsOfRuin || false;
    this.isSwordOfRuin = field.isSwordOfRuin || false;
    this.isTabletsOfRuin = field.isTabletsOfRuin || false;
    this.isVesselOfRuin = field.isVesselOfRuin || false;

    this.attackerSide = new Side(field.attackerSide || {});
    this.defenderSide = new Side(field.defenderSide || {});
  }

  hasWeather(...weathers: Weather[]) {
    return !!(this.weather && weathers.includes(this.weather));
  }

  hasTerrain(...terrains: Terrain[]) {
    return !!(this.terrain && terrains.includes(this.terrain));
  }

  swap() {
    [this.attackerSide, this.defenderSide] = [this.defenderSide, this.attackerSide];
    return this;
  }

  clone() {
    return new Field({
      isFieldTransition: this.isFieldTransition,
      concertHype: this.concertHype,
      feverPitchVolume: this.feverPitchVolume,
      gameType: this.gameType,
      weather: this.weather,
      terrain: this.terrain,
      overlay: this.overlay,
      highStrikerRoll: this.highStrikerRoll,
      rainbowType: this.rainbowType,
      isMagicRoom: this.isMagicRoom,
      isWonderRoom: this.isWonderRoom,
      isGravity: this.isGravity,
      isTargetingAlly: this.isTargetingAlly,
      isCaveCollapse: this.isCaveCollapse,
      attackerSide: this.attackerSide,
      defenderSide: this.defenderSide,
      isAuraBreak: this.isAuraBreak,
      isDarkAura: this.isDarkAura,
      isFairyAura: this.isFairyAura,
      isBeadsOfRuin: this.isBeadsOfRuin,
      isSwordOfRuin: this.isSwordOfRuin,
      isTabletsOfRuin: this.isTabletsOfRuin,
      isVesselOfRuin: this.isVesselOfRuin,
    });
  }
}

export class Side implements State.Side {
  isConcertWakeUp?: boolean;
  beatUpParty?: number[];
  spikes: number;
  steelsurge: boolean;
  vinelash: boolean;
  wildfire: boolean;
  cannonade: boolean;
  volcalith: boolean;
  isSR: boolean;
  isReflect: boolean;
  isLightScreen: boolean;
  isProtected: boolean;
  isSeeded: boolean;
  isForesight: boolean;
  isTailwind: boolean;
  isHelpingHand: boolean;
  isFlowerGift: boolean;
  isFriendGuard: boolean;
    isMirrorArmor?: boolean;
    isSteelySpirit?: boolean;
    isPastelVeil?: boolean;
    isDiving?: boolean;
    isVictoryStar?: boolean;
    isAmuletCoin?: boolean;
    nightmareTurns?: number;
    fieldType?: TypeName;
    shelterType?: TypeName;
    isRockySubstitute?: boolean;
    isFlowerVeil?: boolean;
    isIngrain?: boolean;
    isAquaRing?: boolean;
    isTarShot?: boolean;
    isHealBlocked?: boolean;
    isNightmare?: boolean;
    isEruptionProtected?: boolean;
    isTrapped?: boolean;
    toxicSpikes?: number;
    isSemiInvulnerable?: boolean;
    isEndure?: boolean;
  isAuroraVeil: boolean;
  isBattery: boolean;
  isPowerSpot: boolean;
  isSwitching?: 'out' | 'in';

  constructor(side: State.Side = {}) {
    this.isConcertWakeUp = !!side.isConcertWakeUp;
    this.beatUpParty = side.beatUpParty?.slice();
    this.spikes = side.spikes || 0;
    this.steelsurge = !!side.steelsurge;
    this.vinelash = !!side.vinelash;
    this.wildfire = !!side.wildfire;
    this.cannonade = !!side.cannonade;
    this.volcalith = !!side.volcalith;
    this.isSR = !!side.isSR;
    this.isReflect = !!side.isReflect;
    this.isLightScreen = !!side.isLightScreen;
    this.isProtected = !!side.isProtected;
    this.isSeeded = !!side.isSeeded;
    this.isForesight = !!side.isForesight;
    this.isTailwind = !!side.isTailwind;
    this.isHelpingHand = !!side.isHelpingHand;
    this.isFlowerGift = !!side.isFlowerGift;
    this.isFriendGuard = !!side.isFriendGuard;
    this.isMirrorArmor = !!side.isMirrorArmor;
    this.isSteelySpirit = !!side.isSteelySpirit;
    this.isPastelVeil = !!side.isPastelVeil;
    this.isDiving = !!side.isDiving;
    this.isVictoryStar = !!side.isVictoryStar;
    this.isAmuletCoin = !!side.isAmuletCoin;
    this.nightmareTurns = Math.max(1, Math.floor(side.nightmareTurns || 1));
    this.fieldType = side.fieldType;
    this.shelterType = side.shelterType;
    this.isRockySubstitute = !!side.isRockySubstitute;
    this.isFlowerVeil = !!side.isFlowerVeil;
    this.isIngrain = !!side.isIngrain;
    this.isAquaRing = !!side.isAquaRing;
    this.isTarShot = !!side.isTarShot;
    this.isHealBlocked = !!side.isHealBlocked;
    this.isNightmare = !!side.isNightmare;
    this.isEruptionProtected = !!side.isEruptionProtected;
    this.isTrapped = !!side.isTrapped;
    this.toxicSpikes = side.toxicSpikes || 0;
    this.isSemiInvulnerable = !!side.isSemiInvulnerable;
    this.isEndure = !!side.isEndure;
    this.isAuroraVeil = !!side.isAuroraVeil;
    this.isBattery = !!side.isBattery;
    this.isPowerSpot = !!side.isPowerSpot;
    this.isSwitching = side.isSwitching;
  }

  clone() {
    return new Side(this);
  }
}
