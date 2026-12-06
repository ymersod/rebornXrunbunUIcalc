"use strict";
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
exports.__esModule = true;

var Field = (function () {
    function Field(field) {
        if (field === void 0) { field = {}; }
        var _a, _b;
        this.isFieldTransition = !!field.isFieldTransition;
        this.concertHype = Math.max(0, Math.min(3, (_a = field.concertHype) !== null && _a !== void 0 ? _a : 1));
        this.feverPitchVolume = Math.max(5, Math.min(11, Math.floor((_b = field.feverPitchVolume) !== null && _b !== void 0 ? _b : 8)));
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
    Field.prototype.hasWeather = function () {
        var weathers = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            weathers[_i] = arguments[_i];
        }
        return !!(this.weather && weathers.includes(this.weather));
    };
    Field.prototype.hasTerrain = function () {
        var terrains = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            terrains[_i] = arguments[_i];
        }
        return !!(this.terrain && terrains.includes(this.terrain));
    };
    Field.prototype.swap = function () {
        var _a;
        _a = __read([this.defenderSide, this.attackerSide], 2), this.attackerSide = _a[0], this.defenderSide = _a[1];
        return this;
    };
    Field.prototype.clone = function () {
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
            isVesselOfRuin: this.isVesselOfRuin
        });
    };
    return Field;
}());
exports.Field = Field;
var Side = (function () {
    function Side(side) {
        if (side === void 0) { side = {}; }
        var _a;
        this.isConcertWakeUp = !!side.isConcertWakeUp;
        this.beatUpParty = (_a = side.beatUpParty) === null || _a === void 0 ? void 0 : _a.slice();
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
    Side.prototype.clone = function () {
        return new Side(this);
    };
    return Side;
}());
exports.Side = Side;
//# sourceMappingURL=field.js.map