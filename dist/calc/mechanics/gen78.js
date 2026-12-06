"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
exports.__esModule = true;

var util_1 = require("../util");
var items_1 = require("../items");
var move_1 = require("../move");
var result_1 = require("../result");
var util_2 = require("./util");
exports.strikerdmg = 0;
exports.magdmg = 0;
function isHighStriker(move) {
    return move.category === "Physical" && move.hasType("Fighting") || move.named("Behemoth Bash", "Blaze Kick", "Body Slam", "Bounce", "Brutal Swing", "Bulldoze", "Continental Crush", "Crabhammer", "Double Iron Bash", "Dragon Hammer", "Dragon Rush", "Dual Chop", "Earthquake", "Giga Impact", "Gigaton Hammer", "Glaive Rush", "Grav Apple", "Hard Press", "Headlong Rush", "Heat Crash", "Heavy Slam", "High Horsepower", "Ice Hammer", "Icicle Crash", "Iron Tail", "Ivy Cudgel", "Magnitude", "Meteor Mash", "Mighty Cleave", "Pound", "Sky Drop", "Slam", "Smack Down", "Stomp", "Stomping Tantrum", "Strength", "Supercell Slam", "Temper Flare", "Wood Hammer");
}
function calculateSMSSSV(gen, attacker, defender, move, field) {
    var e_1, _d, e_2, _e, e_3, _f, e_4, _g, e_5, _h, e_6, _j, e_7, _k, e_8, _l, e_9, _m, e_10, _o, e_11, _p, e_12, _q, e_13, _r, e_14, _s, e_15, _t, e_16, _u, e_17, _v, e_18, _w, e_19, _x, e_20, _y, e_21, _z, e_22, _0, e_23, _1, e_24, _2, e_25, _3, e_26, _4, e_27, _5, e_28, _6, e_29, _7, e_30, _8, e_31, _9, e_32, _10, e_33, _11, e_34, _12, e_35, _13, e_36, _14, e_37, _15, e_38, _16;
    var _17;
    if (field.hasTerrain("Deep Earth")) {
        field.isGravity = true;
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Gravity", { isCrit: move.isCrit });
        if (move.named("Gravity")) {
            move.category = "Physical";
            move.type = "Psychic";
            move.target = "allAdjacentFoes";
        }
        if (move.named("Topsy-Turvy")) {
            move.category = "Physical";
            move.type = "Ground";
            move.target = "allAdjacent";
            move.bp = 1;
        }
        if (move.named("Core Enforcer"))
            move.priority = -1;
        if (move.named("Wring Out"))
            move.category = "Physical";
        var _loop_2 = function (pokemon) {
            var boost = function (stat, n) { pokemon.boosts[stat] = Math.max(-6, Math.min(6, pokemon.boosts[stat] + n * (pokemon.hasAbility("Contrary") ? -1 : pokemon.hasAbility("Simple") ? 2 : 1))); };
            if (pokemon.hasAbility("Mimicry") && !field.overlay)
                pokemon.types = ["Ground"];
            if (pokemon.hasAbility("Heavy Metal")) {
                boost("def", 1);
                boost("spe", -1);
            }
            if (pokemon.hasAbility("Light Metal"))
                boost("spe", 1);
            if (pokemon.hasAbility("Slow Start")) {
                boost("atk", 1);
                boost("def", 1);
                boost("spd", 1);
                boost("spe", -6);
            }
            if (pokemon.hasItem("Iron Ball"))
                boost("spe", -2);
            if (pokemon.hasItem("Magnet")) {
                boost("spa", 1);
                boost("spe", -1);
            }
            if (pokemon.hasItem("Telluric Seed"))
                boost("def", 1);
        };
        try {
            for (var _18 = __values([attacker, defender]), _19 = _18.next(); !_19.done; _19 = _18.next()) {
                var pokemon = _19.value;
                _loop_2(pokemon);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_19 && !_19.done && (_d = _18["return"])) _d.call(_18);
            }
            finally { if (e_1) throw e_1.error; }
        }
    }
    if (field.hasTerrain("Dragon's Den")) {
        if (field.hasWeather("Hail", "Snow"))
            field.weather = undefined;
        field.overlay = undefined;
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Dragon Pulse", { isCrit: move.isCrit });
        if (move.named("Rock Climb", "Strength"))
            move.type = "Rock";
        try {
            for (var _20 = __values([attacker, defender]), _21 = _20.next(); !_21.done; _21 = _20.next()) {
                var pokemon = _21.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Dragon"];
                if (pokemon.hasAbility("Magma Armor", "Shell Armor"))
                    pokemon.boosts.def = Math.min(6, pokemon.boosts.def + 1);
                if (pokemon.hasAbility("Magma Armor"))
                    pokemon.boosts.spd = Math.min(6, pokemon.boosts.spd + 1);
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (_21 && !_21.done && (_e = _20["return"])) _e.call(_20);
            }
            finally { if (e_2) throw e_2.error; }
        }
    }
    if (field.hasTerrain("City")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Smog", { isCrit: move.isCrit });
        var _loop_3 = function (pokemon) {
            var boost = function (stat) { pokemon.boosts[stat] = Math.max(-6, Math.min(6, pokemon.boosts[stat] + (pokemon.hasAbility("Contrary") ? -1 : pokemon.hasAbility("Simple") ? 2 : 1))); };
            if (pokemon.hasAbility("Mimicry"))
                pokemon.types = ["Normal"];
            if (pokemon.hasAbility("Big Pecks"))
                boost("def");
            if (pokemon.hasAbility("Early Bird") || pokemon.hasItem("Synthetic Seed"))
                boost("atk");
            if (pokemon.hasAbility("Pickup", "Rattled"))
                boost("spe");
        };
        try {
            for (var _22 = __values([attacker, defender]), _23 = _22.next(); !_23.done; _23 = _22.next()) {
                var pokemon = _23.value;
                _loop_3(pokemon);
            }
        }
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (_23 && !_23.done && (_f = _22["return"])) _f.call(_22);
            }
            finally { if (e_3) throw e_3.error; }
        }
        if (attacker.hasAbility("Frisk"))
            defender.boosts.spd = Math.max(-6, defender.boosts.spd - 1);
        if (defender.hasAbility("Frisk"))
            attacker.boosts.spd = Math.max(-6, attacker.boosts.spd - 1);
    }
    if (field.hasTerrain("Back Alley")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Beat Up", { isCrit: move.isCrit });
        var _loop_4 = function (pokemon) {
            var boost = function (stat) { pokemon.boosts[stat] = Math.max(-6, Math.min(6, pokemon.boosts[stat] + (pokemon.hasAbility("Contrary") ? -1 : pokemon.hasAbility("Simple") ? 2 : 1))); };
            if (pokemon.hasAbility("Mimicry"))
                pokemon.types = ["Normal"];
            if (pokemon.hasAbility("Anticipation", "Forewarn")) {
                boost("def");
                boost("spd");
            }
            if (pokemon.hasAbility("Magician"))
                boost("spa");
            if (pokemon.hasAbility("Merciless", "Pickpocket") || pokemon.hasItem("Synthetic Seed"))
                boost("atk");
            if (pokemon.hasAbility("Rattled"))
                boost("spe");
        };
        try {
            for (var _24 = __values([attacker, defender]), _25 = _24.next(); !_25.done; _25 = _24.next()) {
                var pokemon = _25.value;
                _loop_4(pokemon);
            }
        }
        catch (e_4_1) { e_4 = { error: e_4_1 }; }
        finally {
            try {
                if (_25 && !_25.done && (_g = _24["return"])) _g.call(_24);
            }
            finally { if (e_4) throw e_4.error; }
        }
    }
    if (field.hasTerrain("Big Top")) {
        if (field.highStrikerRoll === undefined && isHighStriker(move)) {
            var results = Array.from({ length: 15 }, function (_, i) {
                var rolled = field.clone();
                rolled.highStrikerRoll = i + 1;
                return calculateSMSSSV(gen, attacker.clone(), defender.clone(), move.clone(), rolled);
            });
            var result_2 = results[0];
            result_2.damage = results.reduce(function (all, r) { return all.concat(r.damage); }, []).sort(function (a, b) { return a - b; });
            return result_2;
        }
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Acrobatics", { isCrit: move.isCrit });
        try {
            for (var _26 = __values([attacker, defender]), _27 = _26.next(); !_27.done; _27 = _26.next()) {
                var pokemon = _27.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Fighting"];
            }
        }
        catch (e_5_1) { e_5 = { error: e_5_1 }; }
        finally {
            try {
                if (_27 && !_27.done && (_h = _26["return"])) _h.call(_26);
            }
            finally { if (e_5) throw e_5.error; }
        }
        if (attacker.hasAbility("Zero to Hero") && attacker.name.includes("Hero"))
            field.attackerSide.isHelpingHand = true;
    }
    if (move.named("Super U.M.D. Move") && !move.fieldCategoryResolved) {
        var results = ["Physical", "Special"].map(function (category) {
            var variant = new move_1.Move(gen, move.name, { isCrit: move.isCrit, overrides: { category: category } });
            variant.fieldCategoryResolved = true;
            return calculateSMSSSV(gen, attacker.clone(), defender.clone(), variant, field.clone());
        });
        return results[1].range().reduce(function (a, b) { return a + b; }, 0) > results[0].range().reduce(function (a, b) { return a + b; }, 0) ? results[1] : results[0];
    }
    if (field.hasTerrain("Chess Board")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Ancient Power", { isCrit: move.isCrit });
        var _loop_5 = function (pokemon) {
            var boost = function (stat) { pokemon.boosts[stat] = Math.max(-6, Math.min(6, pokemon.boosts[stat] + (pokemon.hasAbility("Contrary") ? -1 : pokemon.hasAbility("Simple") ? 2 : 1))); };
            if (pokemon.chessPiece === "Queen" || pokemon.chessPiece === "Rook") {
                boost("def");
                boost("spd");
            }
            if (pokemon.chessPiece === "Bishop") {
                boost("atk");
                boost("spa");
            }
            if (pokemon.hasAbility("Stall", "Stance Change"))
                boost(pokemon.hasAbility("Stance Change") && pokemon.name.includes("Blade") ? "atk" : "def");
            if (pokemon.hasAbility("Mimicry"))
                pokemon.types = ["Psychic"];
        };
        try {
            for (var _28 = __values([attacker, defender]), _29 = _28.next(); !_29.done; _29 = _28.next()) {
                var pokemon = _29.value;
                _loop_5(pokemon);
            }
        }
        catch (e_6_1) { e_6 = { error: e_6_1 }; }
        finally {
            try {
                if (_29 && !_29.done && (_j = _28["return"])) _j.call(_28);
            }
            finally { if (e_6) throw e_6.error; }
        }
        if (attacker.chessPiece === "King")
            move.priority++;
        if (attacker.hasAbility("Merciless") && defender.curHP() < defender.maxHP() * 0.4)
            move.isCrit = true;
        if (attacker.hasAbility("Klutz") && move.named("Ancient Power", "Barrage", "Psychic", "Secret Power", "Strength", "Continental Crush", "Shattered Psyche"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, { attackerName: attacker.name, defenderName: defender.name, moveName: move.name });
    }
    if ((field.terrain || "").startsWith("Short-Circuit")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Discharge", { isCrit: move.isCrit });
        if (move.named("Steel Beam"))
            move.fieldRecoil = [1, 1];
        try {
            for (var _30 = __values([attacker, defender]), _31 = _30.next(); !_31.done; _31 = _30.next()) {
                var pokemon = _31.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Electric"];
                if (pokemon.hasAbility("Defragment"))
                    try {
                        for (var _32 = (e_8 = void 0, __values(["def", "spd"])), _33 = _32.next(); !_33.done; _33 = _32.next()) {
                            var stat = _33.value;
                            pokemon.boosts[stat] = Math.min(6, pokemon.boosts[stat] + 1);
                        }
                    }
                    catch (e_8_1) { e_8 = { error: e_8_1 }; }
                    finally {
                        try {
                            if (_33 && !_33.done && (_l = _32["return"])) _l.call(_32);
                        }
                        finally { if (e_8) throw e_8.error; }
                    }
            }
        }
        catch (e_7_1) { e_7 = { error: e_7_1 }; }
        finally {
            try {
                if (_31 && !_31.done && (_k = _30["return"])) _k.call(_30);
            }
            finally { if (e_7) throw e_7.error; }
        }
    }
    if (field.hasTerrain("Glitch")) {
        try {
            for (var _34 = __values([attacker, defender]), _35 = _34.next(); !_35.done; _35 = _34.next()) {
                var pokemon = _35.value;
                if (pokemon.hasAbility("Mimicry", "RKS System", "Quark Drive") || pokemon.hasItem("Synthetic Seed"))
                    pokemon.types = ["???"];
                if (pokemon.name.includes("Genesect")) {
                    if (pokemon.hasItem("Douse Drive"))
                        pokemon.ability = "Water Absorb";
                    if (pokemon.hasItem("Shock Drive"))
                        pokemon.ability = "Motor Drive";
                    if (pokemon.hasItem("Burn Drive"))
                        pokemon.ability = "Flash Fire";
                }
            }
        }
        catch (e_9_1) { e_9 = { error: e_9_1 }; }
        finally {
            try {
                if (_35 && !_35.done && (_m = _34["return"])) _m.call(_34);
            }
            finally { if (e_9) throw e_9.error; }
        }
        if (defender.name.includes("Genesect") && defender.hasItem("Chill Drive") && move.hasType("Ice"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, { attackerName: attacker.name, defenderName: defender.name, moveName: move.name });
    }
    if (field.hasTerrain("Factory")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Gear Grind", { isCrit: move.isCrit });
        if (move.named("Steel Beam"))
            move.fieldRecoil = [1, 4];
        try {
            for (var _36 = __values([attacker, defender]), _37 = _36.next(); !_37.done; _37 = _36.next()) {
                var pokemon = _37.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Steel"];
            }
        }
        catch (e_10_1) { e_10 = { error: e_10_1 }; }
        finally {
            try {
                if (_37 && !_37.done && (_o = _36["return"])) _o.call(_36);
            }
            finally { if (e_10) throw e_10.error; }
        }
        if (attacker.hasItem("Synthetic Seed"))
            move.isCrit = true;
    }
    if (field.hasTerrain("Deux Finalis")) {
        if (move.named("Judgment", "Multipulse", "Multi-Attack", "Techno Blast"))
            move.category = (0, util_2.getShellSideArmCategory)(attacker, defender);
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Smelling Salts", { isCrit: move.isCrit });
        try {
            for (var _38 = __values([attacker, defender]), _39 = _38.next(); !_39.done; _39 = _38.next()) {
                var pokemon = _39.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Rock"];
            }
        }
        catch (e_11_1) { e_11 = { error: e_11_1 }; }
        finally {
            try {
                if (_39 && !_39.done && (_p = _38["return"])) _p.call(_38);
            }
            finally { if (e_11) throw e_11.error; }
        }
    }
    if (field.hasTerrain("Bewitched Woods")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Dazzling Gleam", { isCrit: move.isCrit });
        try {
            for (var _40 = __values([attacker, defender]), _41 = _40.next(); !_41.done; _41 = _40.next()) {
                var pokemon = _41.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Fairy"];
            }
        }
        catch (e_12_1) { e_12 = { error: e_12_1 }; }
        finally {
            try {
                if (_41 && !_41.done && (_q = _40["return"])) _q.call(_40);
            }
            finally { if (e_12) throw e_12.error; }
        }
    }
    if (field.hasTerrain("Haunted")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Phantom Force", { isCrit: move.isCrit });
        try {
            for (var _42 = __values([attacker, defender]), _43 = _42.next(); !_43.done; _43 = _42.next()) {
                var pokemon = _43.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Ghost"];
            }
        }
        catch (e_13_1) { e_13 = { error: e_13_1 }; }
        finally {
            try {
                if (_43 && !_43.done && (_r = _42["return"])) _r.call(_42);
            }
            finally { if (e_13) throw e_13.error; }
        }
    }
    if (field.hasTerrain("Dimensional")) {
        if (!field.hasWeather("Shadow Sky"))
            field.weather = undefined;
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Dark Pulse", { isCrit: move.isCrit });
        if (move.named("Rage")) {
            move.bp = 60;
            move.type = "Dark";
            move.category = "Physical";
        }
        try {
            for (var _44 = __values([[attacker, field.attackerSide], [defender, field.defenderSide]]), _45 = _44.next(); !_45.done; _45 = _44.next()) {
                var _46 = __read(_45.value, 2), pokemon = _46[0], side = _46[1];
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Dark"];
                if (pokemon.hasAbility("Download") && side.fieldType)
                    pokemon.types = [side.fieldType];
            }
        }
        catch (e_14_1) { e_14 = { error: e_14_1 }; }
        finally {
            try {
                if (_45 && !_45.done && (_s = _44["return"])) _s.call(_44);
            }
            finally { if (e_14) throw e_14.error; }
        }
        if (move.named("Bounce", "Dig", "Dive", "Fly"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: move.name + " (user faints)", terrain: field.terrain
            });
    }
    if (field.hasTerrain("Concert Venue")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Hyper Voice", { isCrit: move.isCrit });
        if (move.named("Terrain Pulse"))
            move.type = "Normal";
        try {
            for (var _47 = __values([[attacker, field.attackerSide], [defender, field.defenderSide]]), _48 = _47.next(); !_48.done; _48 = _47.next()) {
                var _49 = __read(_48.value, 2), pokemon = _49[0], side = _49[1];
                if (pokemon.hasAbility("Mimicry") && !field.overlay)
                    pokemon.types = ["Normal"];
                if (pokemon.hasAbility("Heavy Metal", "Punk Rock", "Rock Head", "Solid Rock", "Soundproof"))
                    pokemon.boosts.def = Math.min(6, pokemon.boosts.def + 1);
                if (field.concertHype >= 1 && pokemon.hasAbility("Emergency Exit", "Run Away"))
                    pokemon.boosts.spe = Math.min(6, pokemon.boosts.spe + 1);
                if (field.concertHype >= 2 && pokemon.hasAbility("Rattled"))
                    pokemon.boosts.spe = Math.min(6, pokemon.boosts.spe + 2);
                if (field.concertHype >= 2) {
                    var waking = pokemon.hasStatus("slp") || pokemon.hasAbility("Comatose");
                    if (waking && side.isConcertWakeUp) {
                        pokemon.originalCurHP = Math.max(0, pokemon.originalCurHP - Math.floor(pokemon.maxHP(true) / 4));
                        side.isConcertWakeUp = false;
                    }
                    if (pokemon.hasStatus("slp"))
                        pokemon.status = "";
                    if (pokemon.hasAbility("Comatose"))
                        pokemon.ability = "";
                }
            }
        }
        catch (e_15_1) { e_15 = { error: e_15_1 }; }
        finally {
            try {
                if (_48 && !_48.done && (_t = _47["return"])) _t.call(_47);
            }
            finally { if (e_15) throw e_15.error; }
        }
        if (!attacker.curHP() || !defender.curHP())
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: move.name,
                terrain: field.terrain
            });
        if (attacker.hasItem("Synthetic Seed"))
            field.attackerSide.isHelpingHand = true;
        if (defender.hasItem("Synthetic Seed"))
            field.defenderSide.isHelpingHand = true;
    }
    if (move.named("Fever Pitch") && attacker.hasStatus("slp"))
        attacker.status = "";
    if (field.hasTerrain("Colosseum") && move.named("Nature Power"))
        move = new move_1.Move(gen, "Beat Up", { isCrit: move.isCrit });
    if (move.named("Beat Up")) {
        var party = field.attackerSide.beatUpParty;
        if (party && party.length) {
            var attacks_1 = party.slice(0, 6).map(function (atk) {
                var hitField = field.clone();
                hitField.attackerSide.beatUpParty = undefined;
                var hitMove = move.clone();
                hitMove.bp = Math.floor(Math.max(1, atk) / 10) + 5;
                hitMove.hits = 1;
                return calculateSMSSSV(gen, attacker.clone(), defender.clone(), hitMove, hitField);
            });
            var damage_1 = Array.from({ length: 16 }, function (_, i) { return attacks_1.reduce(function (sum, hit) { return sum + (typeof hit.damage === "number" ? hit.damage : hit.damage[i]); }, 0); });
            move.hits = 1;
            return new result_1.Result(gen, attacks_1[0].attacker, attacks_1[0].defender, move, field, damage_1, __assign(__assign({}, attacks_1[0].rawDesc), { moveName: "Beat Up" }));
        }
        if (!move.bp)
            move.bp = Math.floor(attacker.species.baseStats.atk / 10) + 5;
    }
    if (field.hasTerrain("Colosseum")) {
        if (move.named("Terrain Pulse"))
            move.type = "Steel";
        if (move.named("First Impression"))
            move.breaksProtect = true;
        if (defender.hasAbility("Rattled", "Wimp Out") || (attacker.hasAbility("Quick Draw") && attacker.abilityOn))
            move.isCrit = true;
        var _loop_6 = function (pokemon) {
            if (pokemon.hasAbility("Mimicry") && !field.overlay)
                pokemon.types = ["Steel"];
            var boost = function (stat, n) {
                if (n === void 0) { n = 1; }
                pokemon.boosts[stat] = Math.max(-6, Math.min(6, pokemon.boosts[stat] + n * (pokemon.hasAbility("Contrary") ? -1 : 1)));
            };
            if (pokemon.hasAbility("Battle Armor", "Shell Armor", "Dauntless Shield"))
                boost("def");
            if (pokemon.hasAbility("Magic Guard", "Mirror Armor", "Dauntless Shield"))
                boost("spd");
            if (pokemon.hasAbility("Intrepid Sword", "Justified", "No Guard")) {
                boost("atk");
                boost("spa");
            }
        };
        try {
            for (var _50 = __values([attacker, defender]), _51 = _50.next(); !_51.done; _51 = _50.next()) {
                var pokemon = _51.value;
                _loop_6(pokemon);
            }
        }
        catch (e_16_1) { e_16 = { error: e_16_1 }; }
        finally {
            try {
                if (_51 && !_51.done && (_u = _50["return"])) _u.call(_50);
            }
            finally { if (e_16) throw e_16.error; }
        }
    }
    if (field.hasTerrain("Corrupted Cave")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Gunk Shot", { isCrit: move.isCrit });
        if (move.named("Terrain Pulse"))
            move.type = "Poison";
        try {
            for (var _52 = __values([attacker, defender]), _53 = _52.next(); !_53.done; _53 = _52.next()) {
                var pokemon = _53.value;
                if (pokemon.hasAbility("Mimicry") && !field.overlay)
                    pokemon.types = ["Poison"];
            }
        }
        catch (e_17_1) { e_17 = { error: e_17_1 }; }
        finally {
            try {
                if (_53 && !_53.done && (_v = _52["return"])) _v.call(_52);
            }
            finally { if (e_17) throw e_17.error; }
        }
    }
    if (field.hasTerrain("Frozen Dimensional")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Ice Beam", { isCrit: move.isCrit });
        if (move.named("Rage")) {
            move.bp = 60;
            move.type = "Dark";
            move.category = "Physical";
        }
        try {
            for (var _54 = __values([attacker, defender]), _55 = _54.next(); !_55.done; _55 = _54.next()) {
                var pokemon = _55.value;
                if (pokemon.hasAbility("Blaze", "Flame Body", "Flare Boost", "Flash Fire", "Magma Armor", "Solar Power"))
                    pokemon.ability = "";
            }
        }
        catch (e_18_1) { e_18 = { error: e_18_1 }; }
        finally {
            try {
                if (_55 && !_55.done && (_w = _54["return"])) _w.call(_54);
            }
            finally { if (e_18) throw e_18.error; }
        }
    }
    if (field.hasTerrain("Sky")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Sky Attack", { isCrit: move.isCrit });
        if (move.named("Bulldoze", "Dig", "Earthquake", "Magnitude"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: move.name, terrain: field.terrain
            });
    }
    if (field.hasTerrain("Infernal")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Punishment", { isCrit: move.isCrit });
        if (field.hasWeather("Rain", "Heavy Rain", "Hail"))
            field.weather = undefined;
        if (attacker.hasAbility("Flash Fire"))
            attacker.abilityOn = true;
    }
    if (field.hasTerrain("Superheated")) {
        if (field.hasWeather("Hail", "Snow"))
            field.weather = undefined;
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Eruption", { isCrit: move.isCrit });
    }
    if (field.hasTerrain("Forest") && move.named("Nature Power"))
        move = new move_1.Move(gen, "Wood Hammer", { isCrit: move.isCrit });
    if (field.hasTerrain("Water")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Whirlpool", { isCrit: move.isCrit });
        if (move.named("Wave Crash"))
            move.recoil = [1, 4];
    }
    if (field.hasTerrain("Underwater")) {
        field.weather = undefined;
        field.overlay = undefined;
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Water Pulse", { isCrit: move.isCrit });
        if (move.named("Wave Crash"))
            move.recoil = [1, 4];
        try {
            for (var _56 = __values([attacker, defender]), _57 = _56.next(); !_57.done; _57 = _56.next()) {
                var pokemon = _57.value;
                if (pokemon.hasItem("Elemental Seed"))
                    pokemon.types = ["Water"];
            }
        }
        catch (e_19_1) { e_19 = { error: e_19_1 }; }
        finally {
            try {
                if (_57 && !_57.done && (_x = _56["return"])) _x.call(_56);
            }
            finally { if (e_19) throw e_19.error; }
        }
    }
    if (field.hasTerrain("Murkwater")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Sludge Wave", { isCrit: move.isCrit });
        try {
            for (var _58 = __values([attacker, defender]), _59 = _58.next(); !_59.done; _59 = _58.next()) {
                var pokemon = _59.value;
                if (pokemon.hasItem("Elemental Seed") && !pokemon.status && !pokemon.hasType("Poison", "Steel") &&
                    !pokemon.hasAbility("Immunity", "Pastel Veil"))
                    pokemon.status = "psn";
            }
        }
        catch (e_20_1) { e_20 = { error: e_20_1 }; }
        finally {
            try {
                if (_59 && !_59.done && (_y = _58["return"])) _y.call(_58);
            }
            finally { if (e_20) throw e_20.error; }
        }
    }
    if (field.hasTerrain("New World")) {
        field.weather = undefined;
        field.overlay = undefined;
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Spacial Rend", { isCrit: move.isCrit });
        try {
            for (var _60 = __values([[attacker, field.attackerSide], [defender, field.defenderSide]]), _61 = _60.next(); !_61.done; _61 = _60.next()) {
                var pair = _61.value;
                if (pair[1].fieldType && pair[0].hasAbility("Mimicry", "Multitype", "RKS System"))
                    pair[0].types = [pair[1].fieldType];
            }
        }
        catch (e_21_1) { e_21 = { error: e_21_1 }; }
        finally {
            try {
                if (_61 && !_61.done && (_z = _60["return"])) _z.call(_60);
            }
            finally { if (e_21) throw e_21.error; }
        }
    }
    if (field.hasTerrain("Inverse")) {
        try {
            for (var _62 = __values([attacker, defender]), _63 = _62.next(); !_63.done; _63 = _62.next()) {
                var pokemon = _63.value;
                if (pokemon.hasAbility("Mimicry") || pokemon.hasItem("Magical Seed"))
                    pokemon.types = ["Normal"];
                if (pokemon.hasItem("Magical Seed"))
                    pokemon.ability = "Normalize";
            }
        }
        catch (e_22_1) { e_22 = { error: e_22_1 }; }
        finally {
            try {
                if (_63 && !_63.done && (_0 = _62["return"])) _0.call(_62);
            }
            finally { if (e_22) throw e_22.error; }
        }
        if (move.named("Nature Power"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: "Trick Room", terrain: field.terrain
            });
    }
    if (field.hasTerrain("Psychic") || field.overlay === "Psychic") {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Psychic", { isCrit: move.isCrit });
        try {
            for (var _64 = __values([attacker, defender]), _65 = _64.next(); !_65.done; _65 = _64.next()) {
                var pokemon = _65.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Psychic"];
                if (pokemon.hasAbility("Anticipation", "Forewarn") && pokemon.abilityOn)
                    pokemon.boosts.spa = Math.min(6, pokemon.boosts.spa + (field.hasTerrain("Psychic") ? 2 : 1));
            }
        }
        catch (e_23_1) { e_23 = { error: e_23_1 }; }
        finally {
            try {
                if (_65 && !_65.done && (_1 = _64["return"])) _1.call(_64);
            }
            finally { if (e_23) throw e_23.error; }
        }
    }
    if ((field.terrain || "").startsWith("Flower Garden ")) {
        try {
            for (var _66 = __values([attacker, defender]), _67 = _66.next(); !_67.done; _67 = _66.next()) {
                var pokemon = _67.value;
                if (pokemon.hasAbility("Mimicry") && !field.overlay)
                    pokemon.types = ["Grass"];
            }
        }
        catch (e_24_1) { e_24 = { error: e_24_1 }; }
        finally {
            try {
                if (_67 && !_67.done && (_2 = _66["return"])) _2.call(_66);
            }
            finally { if (e_24) throw e_24.error; }
        }
        if (move.named("Nature Power")) {
            if (field.hasTerrain("Flower Garden 5"))
                move = new move_1.Move(gen, "Petal Blizzard", { isCrit: move.isCrit });
            else
                return new result_1.Result(gen, attacker, defender, move, field, 0, {
                    attackerName: attacker.name, defenderName: defender.name, moveName: "Growth", terrain: field.terrain
                });
        }
        if (field.hasTerrain("Flower Garden 5") && move.named("Petal Blizzard", "Petal Dance"))
            move.target = "allAdjacentFoes";
    }
    if (field.hasTerrain("Swamp")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Muddy Water", { isCrit: move.isCrit });
        if (!field.overlay)
            try {
                for (var _68 = __values([attacker, defender]), _69 = _68.next(); !_69.done; _69 = _68.next()) {
                    var pokemon = _69.value;
                    if (pokemon.hasAbility("Mimicry"))
                        pokemon.types = ["Water"];
                }
            }
            catch (e_25_1) { e_25 = { error: e_25_1 }; }
            finally {
                try {
                    if (_69 && !_69.done && (_3 = _68["return"])) _3.call(_68);
                }
                finally { if (e_25) throw e_25.error; }
            }
        if (move.named("Explosion", "Mind Blown", "Self-Destruct"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: move.name, terrain: field.terrain
            });
    }
    if (field.hasTerrain("Dark Crystal")) {
        try {
            for (var _70 = __values([attacker, defender]), _71 = _70.next(); !_71.done; _71 = _70.next()) {
                var pokemon = _71.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Dark"];
            }
        }
        catch (e_26_1) { e_26 = { error: e_26_1 }; }
        finally {
            try {
                if (_71 && !_71.done && (_4 = _70["return"])) _4.call(_70);
            }
            finally { if (e_26) throw e_26.error; }
        }
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Dark Pulse", { isCrit: move.isCrit });
        if (move.named("Solar Beam", "Solar Blade") && !field.hasWeather("Sun", "Harsh Sunshine")) {
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: move.name, terrain: field.terrain
            });
        }
    }
    if (field.hasTerrain("Rainbow")) {
        try {
            for (var _72 = __values([attacker, defender]), _73 = _72.next(); !_73.done; _73 = _72.next()) {
                var pokemon = _73.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Dragon"];
            }
        }
        catch (e_27_1) { e_27 = { error: e_27_1 }; }
        finally {
            try {
                if (_73 && !_73.done && (_5 = _72["return"])) _5.call(_72);
            }
            finally { if (e_27) throw e_27.error; }
        }
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Aurora Beam", { isCrit: move.isCrit });
    }
    if (field.hasTerrain("Crystal Fire", "Crystal Water", "Crystal Grass", "Crystal Psychic")) {
        var crystalType = field.terrain.slice(8);
        try {
            for (var _74 = __values([attacker, defender]), _75 = _74.next(); !_75.done; _75 = _74.next()) {
                var pokemon = _75.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = [crystalType];
            }
        }
        catch (e_28_1) { e_28 = { error: e_28_1 }; }
        finally {
            try {
                if (_75 && !_75.done && (_6 = _74["return"])) _6.call(_74);
            }
            finally { if (e_28) throw e_28.error; }
        }
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Power Gem", { isCrit: move.isCrit });
    }
    if (field.hasTerrain("Holy")) {
        try {
            for (var _76 = __values([attacker, defender]), _77 = _76.next(); !_77.done; _77 = _76.next()) {
                var pokemon = _77.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Normal"];
                if (pokemon.hasAbility("RKS System"))
                    pokemon.types = ["Dark"];
            }
        }
        catch (e_29_1) { e_29 = { error: e_29_1 }; }
        finally {
            try {
                if (_77 && !_77.done && (_7 = _76["return"])) _7.call(_76);
            }
            finally { if (e_29) throw e_29.error; }
        }
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Judgment", { isCrit: move.isCrit });
        if (field.isTargetingAlly && move.category !== "Status")
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: move.name, terrain: field.terrain
            });
    }
    if (field.hasTerrain("Fairy Tale")) {
        try {
            for (var _78 = __values([attacker, defender]), _79 = _78.next(); !_79.done; _79 = _78.next()) {
                var pokemon = _79.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Fairy"];
            }
        }
        catch (e_30_1) { e_30 = { error: e_30_1 }; }
        finally {
            try {
                if (_79 && !_79.done && (_8 = _78["return"])) _8.call(_78);
            }
            finally { if (e_30) throw e_30.error; }
        }
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Secret Sword", { isCrit: move.isCrit });
    }
    if (field.hasTerrain("Starlight")) {
        try {
            for (var _80 = __values([attacker, defender]), _81 = _80.next(); !_81.done; _81 = _80.next()) {
                var pokemon = _81.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Dark"];
            }
        }
        catch (e_31_1) { e_31 = { error: e_31_1 }; }
        finally {
            try {
                if (_81 && !_81.done && (_9 = _80["return"])) _9.call(_80);
            }
            finally { if (e_31) throw e_31.error; }
        }
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Moonblast", { isCrit: move.isCrit });
    }
    if (field.hasTerrain("Ashen Beach")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Meditate");
        try {
            for (var _82 = __values([attacker, defender]), _83 = _82.next(); !_83.done; _83 = _82.next()) {
                var pokemon = _83.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Ground"];
            }
        }
        catch (e_32_1) { e_32 = { error: e_32_1 }; }
        finally {
            try {
                if (_83 && !_83.done && (_10 = _82["return"])) _10.call(_82);
            }
            finally { if (e_32) throw e_32.error; }
        }
        if (attacker.hasItem("Telluric Seed"))
            move.isCrit = true;
    }
    if (field.hasTerrain("Snowy Mt")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Avalanche", { isCrit: move.isCrit });
        try {
            for (var _84 = __values([attacker, defender]), _85 = _84.next(); !_85.done; _85 = _84.next()) {
                var pokemon = _85.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Ice"];
            }
        }
        catch (e_33_1) { e_33 = { error: e_33_1 }; }
        finally {
            try {
                if (_85 && !_85.done && (_11 = _84["return"])) _11.call(_84);
            }
            finally { if (e_33) throw e_33.error; }
        }
    }
    if (field.hasTerrain("Mountain")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Rock Slide", { isCrit: move.isCrit });
        try {
            for (var _86 = __values([attacker, defender]), _87 = _86.next(); !_87.done; _87 = _86.next()) {
                var pokemon = _87.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Rock"];
            }
        }
        catch (e_34_1) { e_34 = { error: e_34_1 }; }
        finally {
            try {
                if (_87 && !_87.done && (_12 = _86["return"])) _12.call(_86);
            }
            finally { if (e_34) throw e_34.error; }
        }
    }
    if (field.hasTerrain("Cave")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Rock Tomb", { isCrit: move.isCrit });
        try {
            for (var _88 = __values([attacker, defender]), _89 = _88.next(); !_89.done; _89 = _88.next()) {
                var pokemon = _89.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Rock"];
            }
        }
        catch (e_35_1) { e_35 = { error: e_35_1 }; }
        finally {
            try {
                if (_89 && !_89.done && (_13 = _88["return"])) _13.call(_88);
            }
            finally { if (e_35) throw e_35.error; }
        }
    }
    if (field.hasTerrain("Wasteland")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Gunk Shot", { isCrit: move.isCrit });
        try {
            for (var _90 = __values([attacker, defender]), _91 = _90.next(); !_91.done; _91 = _90.next()) {
                var pokemon = _91.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Poison"];
            }
        }
        catch (e_36_1) { e_36 = { error: e_36_1 }; }
        finally {
            try {
                if (_91 && !_91.done && (_14 = _90["return"])) _14.call(_90);
            }
            finally { if (e_36) throw e_36.error; }
        }
        if (attacker.hasItem("Telluric Seed") || defender.hasItem("Telluric Seed")) {
            field.attackerSide.isSR = true;
            field.defenderSide.isSR = true;
        }
    }
    if (field.hasTerrain("Underwater"))
        field.overlay = undefined;
    if (field.hasTerrain("Electric")) {
        if (move.named("Focus Punch"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: move.name,
                terrain: field.terrain
            });
        if (move.named("Wild Charge"))
            move.recoil = undefined;
        if (move.named("Parabolic Charge"))
            move.drain = [3, 4];
    }
    if (field.hasTerrain("Grassy")) {
        if (move.named("Absorb", "Mega Drain", "Giga Drain", "Horn Leech"))
            move.drain = [3, 4];
    }
    if ((field.hasTerrain("Grassy") || field.overlay === "Grassy") &&
        (0, util_2.isGrounded)(attacker, field) && move.named("Grassy Glide"))
        move.priority = 1;
    if (field.hasTerrain("Misty") && move.named("Explosion", "Mind Blown", "Self-Destruct")) {
        return new result_1.Result(gen, attacker, defender, move, field, 0, {
            attackerName: attacker.name, defenderName: defender.name, moveName: move.name, terrain: field.terrain
        });
    }
    if (field.hasTerrain("Burning") && field.hasWeather("Snow"))
        field.weather = undefined;
    if (field.hasTerrain("Icy") && move.named("Matcha Gotcha"))
        move.drain = [65, 100];
    if (field.hasTerrain("Corrosive Mist")) {
        if (field.overlay === "Misty")
            field.overlay = undefined;
        if (move.named("Nature Power"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: "Corrosive Gas", terrain: field.terrain
            });
    }
    if (field.overlay) {
        var overlayType = field.overlay === "Rainbow" ? "Dragon" : field.overlay === "Psychic" ? "Psychic" :
            field.overlay === "Misty" ? "Fairy" : field.overlay === "Grassy" ? "Grass" : "Electric";
        try {
            for (var _92 = __values([attacker, defender]), _93 = _92.next(); !_93.done; _93 = _92.next()) {
                var pokemon = _93.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = [overlayType];
            }
        }
        catch (e_37_1) { e_37 = { error: e_37_1 }; }
        finally {
            try {
                if (_93 && !_93.done && (_15 = _92["return"])) _15.call(_92);
            }
            finally { if (e_37) throw e_37.error; }
        }
    }
    (0, util_2.checkAirLock)(attacker, field);
    (0, util_2.checkAirLock)(defender, field);
    (0, util_2.checkForecast)(attacker, field.weather);
    (0, util_2.checkForecast)(defender, field.weather);
    (0, util_2.checkItem)(attacker, field.isMagicRoom);
    (0, util_2.checkItem)(defender, field.isMagicRoom);
    (0, util_2.checkWonderRoom)(attacker, field.isWonderRoom);
    (0, util_2.checkWonderRoom)(defender, field.isWonderRoom);
    (0, util_2.checkSeedBoost)(attacker, field);
    (0, util_2.checkSeedBoost)(defender, field);
    (0, util_2.checkDauntlessShield)(attacker, gen);
    (0, util_2.checkDauntlessShield)(defender, gen);
    (0, util_2.computeFinalStats)(gen, attacker, defender, field, "def", "spd", "spe");
    (0, util_2.checkIntimidate)(gen, attacker, defender);
    (0, util_2.checkIntimidate)(gen, defender, attacker);
    (0, util_2.checkDownload)(attacker, defender, field.isWonderRoom, field);
    (0, util_2.checkDownload)(defender, attacker, field.isWonderRoom, field);
    (0, util_2.checkIntrepidSword)(attacker, gen);
    (0, util_2.checkIntrepidSword)(defender, gen);
    (0, util_2.computeFinalStats)(gen, attacker, defender, field, "atk", "spa");
    (0, util_2.checkInfiltrator)(attacker, field.defenderSide);
    (0, util_2.checkInfiltrator)(defender, field.attackerSide);
    var desc = {
        attackerName: attacker.name,
        moveName: move.name,
        defenderName: defender.name,
        isDefenderDynamaxed: defender.isDynamaxed,
        isWonderRoom: field.isWonderRoom
    };
    var result = new result_1.Result(gen, attacker, defender, move, field, 0, desc);
    if (field.hasTerrain("Deep Earth") && move.named("Fly", "Bounce", "Sky Drop", "Flying Press", "Jump Kick", "High Jump Kick"))
        return concertRoll(result);
    if (move.category === "Status" && !move.named("Nature Power")) {
        return concertRoll(result);
    }
    var breaksProtect = move.breaksProtect || (field.hasTerrain("Chess Board") && move.named("Kowtow Cleave")) ||
        move.isZ ||
        attacker.isDynamaxed ||
        (attacker.hasAbility("Unseen Fist") && move.flags.contact);
    if (field.defenderSide.isProtected && !breaksProtect) {
        desc.isProtected = true;
        return concertRoll(result);
    }
    var defenderIgnoresAbility = defender.hasAbility("Full Metal Body", "Neutralizing Gas", "Prism Armor", "Shadow Shield");
    var attackerIgnoresAbility = attacker.hasAbility("Mold Breaker", "Teravolt", "Turboblaze");
    var moveIgnoresAbility = move.named("G-Max Drum Solo", "G-Max Fire Ball", "G-Max Hydrosnipe", "Light That Burns the Sky", "Menacing Moonraze Maelstrom", "Moongeist Beam", "Photon Geyser", "Searing Sunraze Smash", "Sunsteel Strike");
    if (!defenderIgnoresAbility && !defender.hasAbility("Poison Heal")) {
        if (attackerIgnoresAbility) {
            defender.ability = "";
            desc.attackerAbility = attacker.ability;
        }
        if (moveIgnoresAbility) {
            defender.ability = "";
        }
    }
    var isCritical = !defender.hasAbility("Battle Armor", "Shell Armor") &&
        (move.isCrit ||
            (attacker.hasAbility("Merciless") &&
                (defender.hasStatus("psn", "tox") ||
                    (field.hasTerrain("Corrosive") && (0, util_2.isGrounded)(attacker, field)) ||
                    field.hasTerrain("Corrosive Mist", "Murkwater") || (field.hasTerrain("Wasteland") && (0, util_2.isGrounded)(attacker, field))))) &&
        move.timesUsed === 1;
    var type = move.type;
    if (move.named("Weather Ball")) {
        var holdingUmbrella = attacker.hasItem("Utility Umbrella");
        type =
            field.hasWeather("Sun", "Harsh Sunshine") && !holdingUmbrella
                ? "Fire"
                : field.hasWeather("Rain", "Heavy Rain") && !holdingUmbrella
                    ? "Water"
                    : field.hasWeather("Sand")
                        ? "Rock"
                        : field.hasWeather("Hail")
                            ? "Ice"
                            : "Normal";
        desc.weather = field.weather;
        desc.moveType = type;
    }
    else if (move.named("Judgment") &&
        attacker.item &&
        attacker.item.includes("Plate")) {
        type = (0, items_1.getItemBoostType)(attacker.item);
    }
    else if (move.named("Techno Blast") &&
        attacker.item &&
        attacker.item.includes("Drive")) {
        type = (0, items_1.getTechnoBlast)(attacker.item);
    }
    else if (move.named("Multi-Attack") &&
        attacker.item &&
        attacker.item.includes("Memory")) {
        type = (0, items_1.getMultiAttack)(attacker.item);
    }
    else if (move.named("Natural Gift") &&
        attacker.item &&
        attacker.item.includes("Berry")) {
        var gift = (0, items_1.getNaturalGift)(gen, attacker.item);
        type = gift.t;
        desc.moveType = type;
        desc.attackerItem = attacker.item;
    }
    else if (move.named("Nature Power") ||
        (move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field))) {
        type = field.hasTerrain("Ashen Beach", "Inverse", "Misty", "Psychic")
            ? "Psychic"
            : field.hasTerrain("Big Top")
                ? "Flying"
                : field.hasTerrain("Burning", "Superheated")
                    ? "Fire"
                    : field.hasTerrain("Cave", "Chess Board", "Crystal Fire", "Crystal Water", "Crystal Grass", "Crystal Psychic", "Mountain")
                        ? "Rock"
                        : field.hasTerrain("Corrosive", "Corrosive Mist", "Murkwater", "Wasteland")
                            ? "Poison"
                            : field.hasTerrain("Dark Crystal")
                                ? "Dark"
                                : field.hasTerrain("Desert")
                                    ? "Ground"
                                    : field.hasTerrain("Dragon's Den", "New World")
                                        ? "Dragon"
                                        : field.hasTerrain("Electric", "Short-Circuit 0.5", "Short-Circuit 0.8", "Short-Circuit 1.2", "Short-Circuit 1.5", "Short-Circuit 2")
                                            ? "Electric"
                                            : field.hasTerrain("Factory", "Mirror", "Fairy Tale", "Colosseum")
                                                ? "Steel"
                                                : field.hasTerrain("Rocky")
                                                    ? "Fighting"
                                                    : field.hasTerrain("Flower Garden 1", "Flower Garden 2", "Flower Garden 3", "Flower Garden 4", "Flower Garden 5", "Forest", "Grassy")
                                                        ? "Grass"
                                                        : field.hasTerrain("Icy", "Rainbow", "Snowy Mt")
                                                            ? "Ice"
                                                            : field.hasTerrain("Starlight")
                                                                ? "Fairy"
                                                                : field.hasTerrain("Swamp", "Underwater", "Water")
                                                                    ? "Water"
                                                                    : "Normal";
        desc.terrain = field.terrain;
        desc.moveType = type;
    }
    else if (move.named("Revelation Dance")) {
        type = attacker.types[0];
    }
    else if (move.named("Aura Wheel")) {
        if (attacker.named("Morpeko")) {
            type = "Electric";
        }
        else if (attacker.named("Morpeko-Hangry")) {
            type = "Dark";
        }
    }
    var hasAteAbilityTypeChange = false;
    var isAerilate = false;
    var isDragonize = false;
    var isPixilate = false;
    var isRefrigerate = false;
    var isGalvanize = false;
    var isLiquidVoice = false;
    var isNormalize = false;
    var noTypeChange = move.named("Revelation Dance", "Judgment", "Nature Power", "Techno Blast", "Multi Attack", "Natural Gift", "Weather Ball", "Terrain Pulse");
    if (!move.isZ && !noTypeChange) {
        var normal = move.hasType("Normal");
        if ((isAerilate = attacker.hasAbility("Aerilate") && normal)) {
            type = "Flying";
        }
        else if ((isGalvanize = attacker.hasAbility("Galvanize") && normal)) {
            type = "Electric";
        }
        else if ((isLiquidVoice =
            attacker.hasAbility("Liquid Voice") && !!move.flags.sound)) {
            if (field.hasTerrain("Icy")) {
                type = "Ice";
            }
            else {
                type = "Water";
            }
        }
        else if ((isDragonize = attacker.hasAbility("Dragonize") && normal)) {
            type = "Dragon";
        }
        else if ((isPixilate = attacker.hasAbility("Pixilate") && normal)) {
            type = "Fairy";
        }
        else if ((isRefrigerate = attacker.hasAbility("Refrigerate") && normal)) {
            type = "Ice";
        }
        else if ((isNormalize = attacker.hasAbility("Normalize"))) {
            type = "Normal";
        }
        if (isGalvanize ||
            isPixilate || isDragonize ||
            isRefrigerate ||
            isAerilate ||
            isNormalize) {
            desc.attackerAbility = attacker.ability;
            hasAteAbilityTypeChange = true;
        }
        else if (isLiquidVoice) {
            desc.attackerAbility = attacker.ability;
        }
    }
    if (field.hasTerrain("Fairy Tale") &&
        move.named("Cut", "Sacred Sword", "Secret Sword", "Slash")) {
        type = "Steel";
    }
    if (field.hasTerrain("Murkwater") &&
        move.named("Mud Barrage", "Mud Bomb", "Mud Shot", "Mud-Slap", "Thousand Waves")) {
        type = "Water";
    }
    if (field.hasTerrain("Glitch") && move.hasType("Fairy")) {
        type = "Normal";
    }
    if (field.hasTerrain("Ashen Beach") && move.named("Strength")) {
        type = "Fighting";
    }
    if (move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field)) {
        if (field.overlay)
            type = field.overlay === "Rainbow" ? "Dragon" : field.overlay === "Psychic" ? "Psychic" : field.overlay === "Misty" ? "Fairy" : field.overlay === "Grassy" ? "Grass" : "Electric";
        else if (field.hasTerrain("Misty"))
            type = "Fairy";
        else if (field.hasTerrain("Bewitched Woods"))
            type = "Fairy";
        else if (field.hasTerrain("Deux Finalis"))
            type = "Rock";
        else if (field.hasTerrain("Haunted"))
            type = "Ghost";
        else if (field.hasTerrain("Dimensional"))
            type = "Dark";
        else if (field.hasTerrain("Frozen Dimensional"))
            type = "Ice";
        else if (field.hasTerrain("Infernal"))
            type = "Fire";
        else if (field.hasTerrain("Deep Earth"))
            type = "Ground";
        else if (field.hasTerrain("City"))
            type = "Normal";
        else if (field.hasTerrain("Back Alley"))
            type = "Steel";
        else if (field.hasTerrain("Glitch"))
            type = "???";
        else if ((field.terrain || "").startsWith("Short-Circuit"))
            type = "Electric";
    }
    if (field.hasTerrain("Sky") && (move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field) || move.named("Weather Ball") && field.hasWeather("Strong Winds")))
        type = "Flying";
    if (field.hasTerrain("New World") && move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field))
        type = field.attackerSide.fieldType || "Normal";
    if (field.hasTerrain("Inverse") && move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field))
        type = "Normal";
    if (move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field) &&
        ((!field.overlay && field.hasTerrain("Rainbow")) || field.overlay === "Rainbow"))
        type = "Dragon";
    if (move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field) && !field.overlay &&
        field.hasTerrain("Crystal Fire", "Crystal Water", "Crystal Grass", "Crystal Psychic"))
        type = field.terrain.slice(8);
    if (field.hasTerrain("Holy") && move.named("Multi-Attack") && attacker.hasAbility("RKS System"))
        type = "Dark";
    if (field.hasTerrain("Holy") && !field.overlay && move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field))
        type = "Normal";
    if (field.hasTerrain("Fairy Tale") && !field.overlay && move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field))
        type = "Fairy";
    if (field.hasTerrain("Starlight") && !field.overlay && move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field))
        type = "Dark";
    move.type = type;
    if (field.hasTerrain("Water", "Murkwater") && move.hasType("Ground"))
        return concertRoll(result);
    if (field.hasTerrain("Underwater") && move.hasType("Fire"))
        return concertRoll(result);
    if (field.hasTerrain("Glitch")) {
        if (move.hasType("Normal", "Steel", "Fighting", "Ghost", "Poison", "Bug", "Flying", "Ground", "Rock")) {
            move.category = "Physical";
        }
        else {
            move.category = "Special";
        }
    }
    if ((attacker.hasAbility("Triage") && move.drain) ||
        (attacker.hasAbility("Gale Wings") &&
            move.hasType("Flying") &&
            (attacker.curHP() === attacker.maxHP() || field.hasTerrain("Sky") || field.hasTerrain("Mountain", "Snowy Mt") && field.hasWeather("Strong Winds")))) {
        move.priority = 1;
        desc.attackerAbility = attacker.ability;
    }
    var isGhostRevealed = attacker.hasAbility("Scrappy") || field.defenderSide.isForesight;
    var type1Effectiveness = (0, util_2.getMoveEffectiveness)(gen, move, defender.types[0], isGhostRevealed, field.isGravity);
    var type2Effectiveness = defender.types[1]
        ? (0, util_2.getMoveEffectiveness)(gen, move, defender.types[1], isGhostRevealed, field.isGravity)
        : 1;
    var typeEffectiveness = type1Effectiveness * type2Effectiveness;
    if (move.hasType("Shadow"))
        typeEffectiveness = Math.min(2, typeEffectiveness);
    if (typeEffectiveness === 0 &&
        (move.named("Thousand Arrows") ||
            (move.hasType("Ground") && field.hasTerrain("Cave")))) {
        typeEffectiveness = 1;
    }
    else if (typeEffectiveness === 0 &&
        move.hasType("Ground") &&
        defender.hasItem("Iron Ball") &&
        !defender.hasAbility("Klutz")) {
        typeEffectiveness = 1;
    }
    else if (typeEffectiveness === 0 && defender.hasItem("Ring Target")) {
        var effectiveness = gen.types.get((0, util_1.toID)(move.type)).effectiveness;
        if (effectiveness[defender.types[0]] === 0) {
            typeEffectiveness = type2Effectiveness;
        }
        else if (defender.types[1] && effectiveness[defender.types[1]] === 0) {
            typeEffectiveness = type1Effectiveness;
        }
    }
    if ((move.named("Sky Drop") &&
        (defender.hasType("Flying") ||
            defender.weightkg >= 200 ||
            field.isGravity)) ||
        (move.named("Synchronoise") &&
            !defender.hasType(attacker.types[0]) &&
            (!attacker.types[1] || !defender.hasType(attacker.types[1]))) ||
        (move.named("Dream Eater") &&
            !(defender.hasStatus("slp") || defender.hasAbility("Comatose") || attacker.hasAbility("World of Nightmares"))) ||
        (move.named("Steel Roller") && !field.terrain) ||
        (move.named("Poltergeist") && !defender.item && !field.hasTerrain("Chess Board"))) {
        return concertRoll(result);
    }
    if ((field.hasWeather("Harsh Sunshine") && move.hasType("Water")) ||
        (field.hasWeather("Heavy Rain") && move.hasType("Fire"))) {
        desc.weather = field.weather;
        return concertRoll(result);
    }
    if (field.hasWeather("Strong Winds") &&
        defender.hasType("Flying") &&
        gen.types.get((0, util_1.toID)(move.type)).effectiveness["Flying"] > 1) {
        typeEffectiveness /= 2;
        desc.weather = field.weather;
    }
    if (field.hasTerrain("Dragon's Den") &&
        defender.hasAbility("Multiscale") && defender.hasType("Dragon") &&
        gen.types.get((0, util_1.toID)(move.type)).effectiveness["Dragon"] > 1) {
        typeEffectiveness /= 2;
        desc.terrain = field.terrain;
    }
    if (field.hasTerrain("Flower Garden 4", "Flower Garden 5") &&
        defender.hasType("Grass") &&
        gen.types.get((0, util_1.toID)(move.type)).effectiveness["Grass"] > 1) {
        typeEffectiveness /= 2;
        desc.terrain = field.terrain;
    }
    if (field.hasTerrain("Dragon's Den") && defender.hasAbility("Good as Gold") && defender.hasType("Steel") &&
        gen.types.get((0, util_1.toID)(move.type)).effectiveness["Steel"] > 1)
        typeEffectiveness /= 2;
    var moveType = gen.types.get((0, util_1.toID)(move.type)).effectiveness[defender.types[0]] *
        (defender.types[1]
            ? gen.types.get((0, util_1.toID)(move.type)).effectiveness[defender.types[1]]
            : 1);
    var addedType;
    switch (field.terrain) {
        case "Dark Crystal":
            if (move.named("Tera Starstorm")) {
                var chart_1 = gen.types.get((0, util_1.toID)("Dark")).effectiveness;
                typeEffectiveness *= defender.types.reduce(function (value, t) { return value * chart_1[t]; }, 1);
            }
            break;
        case "Ashen Beach":
            addedType = gen.types.get((0, util_1.toID)("psychic"));
            if (move.named("Strength")) {
                typeEffectiveness =
                    (attacker.hasAbility("Scrappy") && defender.hasType("Ghost")
                        ? 1
                        : moveType) *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "Frozen Dimensional":
            if (move.named("Dark Pulse", "Hydro Pump", "Muddy Water", "Night Slash", "Surf", "Water Pulse")) {
                var iceType = gen.types.get((0, util_1.toID)("Ice"));
                var iceEffectiveness = iceType.effectiveness[defender.types[0]] *
                    (defender.types[1]
                        ? iceType.effectiveness[defender.types[1]]
                        : 1);
                typeEffectiveness *= iceEffectiveness;
                desc.terrain = field.terrain;
            }
            break;
        case "Deep Earth":
            if (move.hasType("Ground") && defender.hasType("Ground"))
                typeEffectiveness *= 0.5;
            break;
        case "City":
            if (move.named("First Impression")) {
                var normal_1 = gen.types.get((0, util_1.toID)("Normal")).effectiveness;
                typeEffectiveness *= defender.types.reduce(function (value, t) { return value * normal_1[t]; }, 1);
            }
            break;
        case "Back Alley":
            if (move.named("First Impression")) {
                var dark_1 = gen.types.get((0, util_1.toID)("Dark")).effectiveness;
                typeEffectiveness *= defender.types.reduce(function (value, t) { return value * dark_1[t]; }, 1);
            }
            break;
        case "Burning":
            if (move.named("Smog", "Clear Smog", "Rock Slide", "Smack Down", "Thousand Arrows")) {
                var fire_1 = gen.types.get((0, util_1.toID)("Fire")).effectiveness;
                typeEffectiveness *= defender.types.reduce(function (value, t) { return value * fire_1[t]; }, 1);
            }
            break;
        case "New World":
        case "Dragon's Den":
            addedType = gen.types.get((0, util_1.toID)("fire"));
            if (move.named("Doom Desire") && field.hasTerrain("New World")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
                if (!field.hasTerrain("New World") && (defender.hasAbility("Flash Fire") ||
                    field.hasWeather("Heavy Rain"))) {
                    typeEffectiveness *= 0;
                }
            }
            else if (move.named("Smack Down", "Thousand Arrows", "Earthquake", "Rock Climb", "Strength") &&
                field.hasTerrain("Dragon's Den")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
                if (!field.hasTerrain("New World") && (defender.hasAbility("Flash Fire") ||
                    field.hasWeather("Heavy Rain"))) {
                    typeEffectiveness *= 0;
                }
            }
            break;
        case "Corrosive":
        case "Wasteland":
        case "Corrosive Mist":
            addedType = gen.types.get((0, util_1.toID)("poison"));
            if ((move.named("Apple Acid", "Mud Bomb", "Mud Shot", "Mud-Slap", "Muddy Water", "Smack Down", "Thousand Arrows", "Whirlpool") ||
                move.hasType("Grass")) &&
                field.hasTerrain("Corrosive")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            else if (move.named("Mud Bomb", "Mud-Slap", "Mud Shot") &&
                field.hasTerrain("Wasteland")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            if ((move.named("Apple Acid", "Bubble", "Bubble Beam", "Sparkling Aria", "Energy Ball", "Misty Explosion") ||
                (move.hasType("Flying") && move.category === "Special")) &&
                field.hasTerrain("Corrosive Mist")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "Chess Board":
        case "Rocky":
            addedType = gen.types.get((0, util_1.toID)("rock"));
            if (move.named("Ancient Power", "Barrage", "Nature Power", "Psychic", "Secret Power", "Strength", "Continental Crush", "Shattered Psyche") &&
                field.hasTerrain("Chess Board")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            else if (move.named("Bulldoze", "Earthquake", "Magnitude", "Rock Climb", "Strength") &&
                field.hasTerrain("Rocky")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "Crystal Fire":
        case "Crystal Water":
        case "Crystal Grass":
        case "Crystal Psychic":
            if (move.hasType("Rock") || move.named("Judgment", "Multi-Attack", "Rock Climb", "Strength", "Prismatic Laser")) {
                var chart_2 = gen.types.get((0, util_1.toID)(field.terrain.slice(8))).effectiveness;
                typeEffectiveness *= defender.types.reduce(function (value, t) { return value * chart_2[t]; }, 1);
            }
            break;
        case "Electric":
            addedType = gen.types.get((0, util_1.toID)("electric"));
            if (move.named("Explosion", "Hurricane", "Muddy Water", "Self-Destruct", "Smack Down", "Surf", "Thousand Arrows", "Hydro Vortex")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "Fairy Tale":
            addedType = gen.types.get((0, util_1.toID)("dragon"));
            if (move.hasType("Fire")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "Icy":
        case "Snowy Mt":
            addedType = gen.types.get((0, util_1.toID)("ice"));
            if (move.hasType("Rock")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "Murkwater":
            if (move.named("Sludge Wave") || move.hasType("Water") || move.named("Apple Acid", "Smack Down")) {
                addedType = gen.types.get((0, util_1.toID)(move.named("Sludge Wave") ? "Water" : "Poison"));
                typeEffectiveness *= addedType.effectiveness[defender.types[0]] *
                    (defender.types[1] ? addedType.effectiveness[defender.types[1]] : 1);
            }
            break;
        case "Short-Circuit 0.5":
        case "Short-Circuit 0.8":
        case "Short-Circuit 1.2":
        case "Short-Circuit 1.5":
        case "Short-Circuit 2":
            if (move.named("Steel Beam", "Flash Cannon", "Gear Grind", "Gyro Ball", "Magnet Bomb", "Muddy Water", "Surf") ||
                (attacker.hasAbility("Steelworker") && move.hasType("Steel"))) {
                addedType = gen.types.get((0, util_1.toID)("electric"));
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
                if (defender.hasAbility("Volt Absorb", "Lightning Rod", "Motor Drive")) {
                    typeEffectiveness *= 0;
                }
            }
            break;
        case "Starlight":
            if (move.hasType("Dark") || move.named("Solar Beam", "Solar Blade")) {
                addedType = gen.types.get((0, util_1.toID)("fairy"));
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            else if (move.named("Doom Desire")) {
                addedType = gen.types.get((0, util_1.toID)("fire"));
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "New World":
            if (move.named("Doom Desire")) {
                addedType = gen.types.get((0, util_1.toID)("fire"));
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
                if (defender.hasAbility("Flash Fire") ||
                    field.hasWeather("Heavy Rain")) {
                    typeEffectiveness *= 0;
                }
            }
            break;
        case "Swamp":
        case "Underwater":
            addedType = gen.types.get((0, util_1.toID)("water"));
            if (move.named("Smack Down", "Thousand Arrows") &&
                field.hasTerrain("Swamp")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            else if ((move.hasType("Ground") || move.named("Dragon Darts", "Grav Apple")) && field.hasTerrain("Underwater")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        default:
            typeEffectiveness = typeEffectiveness;
    }
    if (field.hasTerrain("Forest") && move.named("Cut", "Air Cutter", "Air Slash", "Breaking Swipe", "Fury Cutter", "Gale Strike", "Psycho Cut", "Slash")) {
        var chart_3 = gen.types.get((0, util_1.toID)("Grass")).effectiveness;
        typeEffectiveness *= defender.types.reduce(function (value, t) { return value * chart_3[t]; }, 1);
        if (defender.hasAbility("Sap Sipper"))
            typeEffectiveness = 0;
    }
    if (field.hasTerrain("Underwater") &&
        move.hasType("Water") &&
        defender.hasType("Water")) {
        typeEffectiveness *= 2;
        desc.terrain = field.terrain;
    }
    else if (field.hasTerrain("Holy") && move.hasType("Normal")) {
        var chart_4 = gen.types.get((0, util_1.toID)("Normal")).effectiveness;
        typeEffectiveness = defender.types.reduce(function (value, t) { return value * (t === "Ghost" || t === "Dark" ? 2 : chart_4[t]); }, 1);
    }
    else if (field.hasTerrain("Holy") && move.named("Spirit Break") && defender.hasType("Ghost")) {
        typeEffectiveness *= 2;
    }
    else if (field.hasTerrain("Fairy Tale") &&
        move.hasType("Steel") &&
        defender.hasType("Dragon")) {
        typeEffectiveness *= 2;
    }
    else if (field.hasTerrain("Glitch")) {
        if (move.hasType("Bug") && defender.hasType("Poison")) {
            typeEffectiveness *= 4;
        }
        if (move.hasType("Poison") && defender.hasType("Bug")) {
            typeEffectiveness *= 2;
        }
        if (move.hasType("Ice") && defender.hasType("Fire")) {
            typeEffectiveness *= 2;
        }
        if (move.hasType("Dragon"))
            typeEffectiveness = 1;
        if (move.hasType("Ghost", "Dark") && defender.hasType("Steel"))
            typeEffectiveness *= 0.5;
        if (move.hasType("Ghost") && defender.hasType("Psychic")) {
            typeEffectiveness = 0;
        }
    }
    else if (field.hasTerrain("Inverse")) {
        typeEffectiveness = defender.types.reduce(function (value, t) {
            var ordinary = (0, util_2.getMoveEffectiveness)(gen, move, t, false, false);
            var inverted = ordinary === 0 ? 2 : 1 / ordinary;
            if (t === "Flying" && field.hasWeather("Strong Winds") && inverted > 1)
                inverted = 1;
            return value * inverted;
        }, 1);
    }
    if (field.hasTerrain("Electric") && attacker.hasAbility("Teravolt") && move.hasType("Electric")) {
        var chart_5 = gen.types.get((0, util_1.toID)(move.type)).effectiveness;
        typeEffectiveness = defender.types.reduce(function (value, type) {
            return value * (type === "Ground" ? 1 : chart_5[type]);
        }, 1);
    }
    if (field.hasTerrain("Haunted")) {
        if (move.hasType("Ghost") || move.named("Spirit Break"))
            typeEffectiveness = defender.types.reduce(function (value, t) { return value *
                (move.hasType("Ghost") && t === "Normal" ? 1 : move.named("Spirit Break") && t === "Ghost" ? 2 : (0, util_2.getMoveEffectiveness)(gen, move, t, isGhostRevealed, field.isGravity)); }, 1);
        if (move.named("Fire Spin", "Flame Burst", "Flame Charge", "Inferno"))
            typeEffectiveness *= defender.types.reduce(function (value, t) { return value *
                (t === "Normal" ? 1 : gen.types.get((0, util_1.toID)("Ghost")).effectiveness[t]); }, 1);
    }
    if (field.hasTerrain("Bewitched Woods")) {
        typeEffectiveness = defender.types.reduce(function (value, t) {
            var e = (0, util_2.getMoveEffectiveness)(gen, move, t, isGhostRevealed, field.isGravity);
            if (move.hasType("Fairy") && t === "Steel")
                e = 2;
            if ((move.hasType("Fairy") && t === "Dark") || (move.hasType("Dark") && t === "Fairy") || (move.hasType("Poison") && t === "Grass"))
                e = 1;
            if (move.hasType("Fairy") && e > 1 && (defender.hasAbility("Pastel Veil") || field.defenderSide.isPastelVeil))
                e = 1;
            return value * e;
        }, 1);
    }
    if (field.hasTerrain("Deux Finalis")) {
        if (move.hasType("Fairy"))
            typeEffectiveness = 1;
        if (move.hasType("Ghost") && defender.hasType("Rock"))
            typeEffectiveness *= 0.5;
    }
    if (field.hasTerrain("Icy", "Snowy Mt") && defender.hasType("Ice") && defender.hasAbility("Ice Scales") &&
        gen.types.get((0, util_1.toID)(move.type)).effectiveness.Ice > 1)
        typeEffectiveness /= 2;
    if (field.hasTerrain("Frozen Dimensional") && defender.hasAbility("Ice Face") && defender.named("Eiscue"))
        return concertRoll(result);
    if (field.hasTerrain("Sky")) {
        if (move.named("Bonemerang") || attacker.hasAbility("Long Reach")) {
            typeEffectiveness = defender.types.reduce(function (value, t) { return value * (t === "Flying" ? 2 :
                (0, util_2.getMoveEffectiveness)(gen, move, t, isGhostRevealed, field.isGravity)); }, 1);
        }
        if (move.named("Dive", "Twister")) {
            var chart_6 = gen.types.get((0, util_1.toID)("Flying")).effectiveness;
            typeEffectiveness *= defender.types.reduce(function (value, t) { return value * chart_6[t]; }, 1);
        }
        if (move.named("Flying Press")) {
            var chart = gen.types.get((0, util_1.toID)("Flying")).effectiveness;
            try {
                for (var _94 = __values(defender.types), _95 = _94.next(); !_95.done; _95 = _94.next()) {
                    var t = _95.value;
                    if (chart[t] < 1)
                        typeEffectiveness /= chart[t];
                }
            }
            catch (e_38_1) { e_38 = { error: e_38_1 }; }
            finally {
                try {
                    if (_95 && !_95.done && (_16 = _94["return"])) _16.call(_94);
                }
                finally { if (e_38) throw e_38.error; }
            }
        }
    }
    if (field.hasTerrain("Superheated") && (move.hasType("Rock") || move.named("Clear Smog", "Gust", "Icy Wind", "Ominous Wind", "Precipice Blades", "Razor Wind", "Silver Wind", "Smog", "Twister", "Dig", "Dive", "Egg Bomb", "Explosion", "Magnet Bomb", "Seismic Toss", "Self-Destruct"))) {
        var chart_7 = gen.types.get((0, util_1.toID)("Fire")).effectiveness;
        typeEffectiveness *= defender.types.reduce(function (value, t) { return value * chart_7[t]; }, 1);
        if (defender.hasAbility("Flash Fire", "Well-Baked Body", "Magma Armor"))
            typeEffectiveness = 0;
    }
    if (field.hasTerrain("Infernal")) {
        if (move.hasType("Fire") && defender.hasType("Ghost"))
            typeEffectiveness *= 2;
        var extra = move.hasType("Ground", "Rock", "Steel") ? "Fire" :
            move.named("Aura Sphere", "Frustration", "Spirit Break") ? "Dark" : undefined;
        if (extra) {
            var chart_8 = gen.types.get((0, util_1.toID)(extra)).effectiveness;
            typeEffectiveness *= defender.types.reduce(function (value, t) { return value * chart_8[t]; }, 1);
        }
    }
    if (field.hasTerrain("Dimensional", "Frozen Dimensional", "Infernal", "Deux Finalis") && defender.hasItem("Soul Dew") && defender.named("Latios", "Latias", "Latios-Mega", "Latias-Mega") && move.hasType("Dark", "Ghost"))
        typeEffectiveness *= 0.5;
    if (field.hasTerrain("Flower Garden 2", "Flower Garden 3", "Flower Garden 4", "Flower Garden 5") && move.named("Cut")) {
        typeEffectiveness = defender.types.reduce(function (value, t) { return value * (t === "Grass" ? 2 :
            (0, util_2.getMoveEffectiveness)(gen, move, t, isGhostRevealed, field.isGravity)); }, 1);
    }
    if (field.hasTerrain("Corrupted Cave")) {
        var extra_1 = move.named("Diamond Storm", "Rock Slide", "Rock Tomb", "Smack Down", "Stone Edge") ? "Poison" : move.named("Gunk Shot", "Sludge Wave") ? "Rock" : undefined;
        if (extra_1)
            typeEffectiveness *= defender.types.reduce(function (value, t) { return value * gen.types.get((0, util_1.toID)(extra_1)).effectiveness[t]; }, 1);
    }
    if ((field.hasTerrain("Rainbow") || field.overlay === "Rainbow") &&
        move.hasType("Normal") && move.category === "Special" && field.rainbowType) {
        var chart_9 = gen.types.get((0, util_1.toID)(field.rainbowType)).effectiveness;
        typeEffectiveness *= defender.types.reduce(function (value, t) { return value * chart_9[t]; }, 1);
    }
    if (typeEffectiveness === 0) {
        return concertRoll(result);
    }
    if ((field.hasTerrain("Desert") && field.hasWeather("Sun", "Harsh Sunshine") &&
        defender.hasType("Grass", "Water") && !defender.hasItem("Utility Umbrella") && move.hasType("Water")) ||
        (defender.hasAbility("Wonder Guard") && typeEffectiveness <= 1) ||
        (move.hasType("Fire") &&
            defender.hasAbility("Magma Armor") &&
            field.hasTerrain("Dragon's Den", "Infernal", "Superheated")) ||
        (move.hasType("Grass") && defender.hasAbility("Sap Sipper")) ||
        (move.hasType("Fire") &&
            defender.hasAbility("Flash Fire", "Well-Baked Body")) ||
        (move.hasType("Water") &&
            defender.hasAbility("Dry Skin", "Storm Drain", "Water Absorb")) ||
        (move.hasType("Electric") &&
            defender.hasAbility("Lightning Rod", "Motor Drive", "Volt Absorb")) ||
        (move.hasType("Ground") &&
            !field.isGravity &&
            !move.named("Thousand Arrows") &&
            !defender.hasItem("Iron Ball") &&
            defender.hasAbility("Levitate")) ||
        (move.flags.bullet &&
            (defender.hasAbility("Bulletproof") ||
                ((defender.boosts.def > 0 || field.defenderSide.isRockySubstitute) && field.hasTerrain("Rocky") && !attacker.hasAbility("Hotshot")))) ||
        (move.flags.sound &&
            !move.named("Clangorous Soul") &&
            defender.hasAbility("Soundproof")) ||
        (move.priority > 0 &&
            (defender.hasAbility("Queenly Majesty", "Dazzling", "Armor Tail") ||
                (field.hasTerrain("Starlight") && (defender.hasAbility("Mirror Armor") || field.defenderSide.isMirrorArmor)))) ||
        (move.hasType("Ground") && field.hasTerrain("Deep Earth") && !move.named("Thousand Arrows") && !defender.hasItem("Iron Ball") &&
            defender.hasAbility("Contrary", "Gravity Control", "Magnet Pull", "Oblivious", "Unaware")) ||
        (move.hasType("Ground") && defender.hasAbility("Earth Eater"))) {
        desc.defenderAbility = defender.ability;
        return concertRoll(result);
    }
    if (move.hasType("Ground") &&
        !move.named("Thousand Arrows") &&
        !field.isGravity &&
        defender.hasItem("Air Balloon")) {
        desc.defenderItem = defender.item;
        return concertRoll(result);
    }
    if (move.hasType("Ground") &&
        !move.named("Thousand Arrows") &&
        !field.isGravity &&
        defender.hasItem("Synthetic Seed") &&
        field.hasTerrain("Short-Circuit 0.5", "Short-Circuit 0.8", "Short-Circuit 1.2", "Short-Circuit 1.5", "Short-Circuit 2")) {
        desc.defenderItem = defender.item;
        return concertRoll(result);
    }
    if (move.priority > 0 &&
        (field.hasTerrain("Psychic") || field.overlay === "Psychic") &&
        (0, util_2.isGrounded)(defender, field)) {
        desc.terrain = field.terrain;
        return concertRoll(result);
    }
    var weightBasedMove = move.named("Heat Crash", "Heavy Slam", "Low Kick", "Grass Knot");
    if (defender.isDynamaxed && weightBasedMove) {
        return concertRoll(result);
    }
    desc.HPEVs = "".concat(defender.evs.hp.toString(), " HP");
    if (field.hasTerrain("Rainbow") && move.named("Sonic Boom")) {
        var lostHP = 140;
        result.damage = lostHP;
        return concertRoll(result);
    }
    if (field.hasTerrain("Deep Earth") && move.named("Gravity", "Psywave")) {
        result.damage = move.named("Gravity") ? Math.floor(defender.curHP() / 2) :
            Array.from({ length: 16 }, function (_, i) { return attacker.level + Math.floor(attacker.level * i / 15); });
        return concertRoll(result);
    }
    var fixedDamage = field.hasTerrain("Deep Earth") && move.named("Seismic Toss") ? Math.floor(attacker.level * 1.5) : field.hasTerrain("Haunted") && move.named("Night Shade") ? Math.floor(attacker.level * 1.5) : field.hasTerrain("Frozen Dimensional", "Dimensional") && move.named("Dragon Rage") ? 140 : (0, util_2.handleFixedDamageMoves)(attacker, move);
    if (fixedDamage) {
        if (attacker.hasAbility("Parental Bond")) {
            result.damage = [fixedDamage, fixedDamage];
            desc.attackerAbility = attacker.ability;
        }
        else {
            result.damage = fixedDamage;
        }
        return concertRoll(result);
    }
    if (move.named("Final Gambit")) {
        result.damage = attacker.curHP();
        return concertRoll(result);
    }
    if (move.named("Guardian of Alola")) {
        var zLostHP = Math.floor((defender.curHP() * 3) / 4);
        if (field.defenderSide.isProtected &&
            attacker.item &&
            attacker.item.includes(" Z")) {
            zLostHP = Math.ceil(zLostHP / 4 - 0.5);
        }
        result.damage = zLostHP;
        return concertRoll(result);
    }
    if (move.named("Nature's Madness")) {
        var lostHP = 0;
        if (field.hasTerrain("Grassy", "Forest", "Holy", "New World")) {
            lostHP = field.defenderSide.isProtected
                ? 0
                : Math.floor(defender.curHP() * (field.hasTerrain("Holy") ? 0.66 : 0.75));
        }
        else {
            lostHP = field.defenderSide.isProtected
                ? 0
                : Math.floor(defender.curHP() * 0.5);
        }
        result.damage = lostHP;
        return concertRoll(result);
    }
    if (move.named("Spectral Thief")) {
        var stat = void 0;
        for (stat in defender.boosts) {
            if (defender.boosts[stat]) {
                attacker.boosts[stat] += attacker.hasAbility("Contrary")
                    ? -defender.boosts[stat]
                    : defender.boosts[stat];
                if (attacker.boosts[stat] > 6)
                    attacker.boosts[stat] = 6;
                if (attacker.boosts[stat] < -6)
                    attacker.boosts[stat] = -6;
                attacker.stats[stat] = (0, util_2.getModifiedStat)(attacker.rawStats[stat], attacker.boosts[stat]);
            }
        }
    }
    if (move.hits > 1) {
        desc.hits = move.hits;
    }
    var turnOrder = attacker.stats.spe > defender.stats.spe ? "first" : "last";
    var basePower = calculateBasePowerSMSS(gen, attacker, defender, move, field, hasAteAbilityTypeChange, desc);
    if (basePower === 0) {
        return concertRoll(result);
    }
    var attack = calculateAttackSMSS(gen, attacker, defender, move, field, desc, isCritical);
    var attackSource = move.named("Foul Play") ? defender : attacker;
    if (move.named("Photon Geyser", "Light That Burns The Sky")) {
        move.category =
            attackSource.stats.atk > attackSource.stats.spa ? "Physical" : "Special";
    }
    var attackStat = move.named("Shell Side Arm") &&
        (0, util_2.getShellSideArmCategory)(attacker, defender) === "Physical"
        ? "atk"
        : move.named("Body Press")
            ? "def"
            : field.hasTerrain("Glitch") &&
                move.category === "Special" &&
                attackSource.stats.spa < attackSource.stats.spd
                ? "spd"
                : move.category === "Special"
                    ? "spa"
                    : "atk";
    var defense = calculateDefenseSMSS(gen, attacker, defender, move, field, desc, isCritical);
    var hitsPhysical = move.overrideDefensiveStat === "def" ||
        move.category === "Physical" ||
        (move.named("Shell Side Arm") &&
            (0, util_2.getShellSideArmCategory)(attacker, defender) === "Physical");
    var defenseStat = hitsPhysical
        ? "def"
        : !hitsPhysical &&
            field.hasTerrain("Glitch") &&
            defender.stats.spa > defender.stats.spd
            ? "spa"
            : "spd";
    var baseDamage = (0, util_2.getBaseDamage)(attacker.level, basePower, attack, defense);
    var isSpread = field.gameType !== "Singles" &&
        ["allAdjacent", "allAdjacentFoes"].includes(move.target);
    if (isSpread && !(field.hasTerrain("Chess Board") && attacker.chessPiece === "Knight")) {
        baseDamage = (0, util_2.pokeRound)((0, util_2.OF32)(baseDamage * 3072) / 4096);
    }
    if (attacker.hasAbility("Parental Bond (Child)")) {
        baseDamage = (0, util_2.pokeRound)((0, util_2.OF32)(baseDamage * 1024) / 4096);
    }
    var noWeatherBoost = defender.hasItem("Utility Umbrella");
    if (!noWeatherBoost &&
        ((field.hasWeather("Sun", "Harsh Sunshine") && move.hasType("Fire")) ||
            (field.hasWeather("Rain", "Heavy Rain") && move.hasType("Water")))) {
        baseDamage = (0, util_2.pokeRound)((0, util_2.OF32)(baseDamage * 6144) / 4096);
        desc.weather = field.weather;
    }
    else if (!noWeatherBoost &&
        ((field.hasWeather("Sun") && move.hasType("Water")) ||
            (field.hasWeather("Rain") && move.hasType("Fire")))) {
        baseDamage = (0, util_2.pokeRound)((0, util_2.OF32)(baseDamage * 2048) / 4096);
        desc.weather = field.weather;
    }
    if (isCritical) {
        baseDamage = Math.floor((0, util_2.OF32)(baseDamage * (field.hasTerrain("Deux Finalis") && (defender.hasItem("Amulet Coin") || field.defenderSide.isAmuletCoin) ? 1 : 1.5)));
        desc.isCritical = isCritical;
    }
    if (field.hasTerrain("Deux Finalis") && attacker.hasAbility("Beads of Ruin") && defender.hasStatus("ptr"))
        baseDamage = Math.floor(baseDamage * 1.3);
    var stabMod = 4096;
    if (attacker.hasType(move.type)) {
        if (attacker.hasAbility("Adaptability")) {
            stabMod = 8192;
            desc.attackerAbility = attacker.ability;
        }
        else {
            stabMod = 6144;
        }
    }
    else if (attacker.hasAbility("Protean", "Libero")) {
        stabMod = 6144;
        desc.attackerAbility = attacker.ability;
    }
    var applyBurn = attacker.hasStatus("brn") &&
        move.category === "Physical" &&
        !attacker.hasAbility("Guts") &&
        !move.named("Facade");
    desc.isBurned = applyBurn;
    var finalMods = calculateFinalModsSMSS(gen, attacker, defender, move, field, desc, isCritical, typeEffectiveness);
    var protect = false;
    if (field.defenderSide.isProtected &&
        ((field.hasTerrain("Chess Board") && move.named("Kowtow Cleave")) || attacker.isDynamaxed ||
            (move.isZ && attacker.item && attacker.item.includes(" Z")))) {
        protect = true;
        desc.isProtected = true;
    }
    var finalMod = (0, util_2.chainMods)(finalMods, 41, 131072);
    var childDamage;
    if (attacker.hasAbility("Parental Bond") && move.hits === 1 && !isSpread) {
        var child = attacker.clone();
        child.ability = "Parental Bond (Child)";
        (0, util_2.checkMultihitBoost)(gen, child, defender, move, field, desc);
        childDamage = calculateSMSSSV(gen, child, defender, move, field).damage;
        desc.attackerAbility = attacker.ability;
    }
    var damage = [];
    for (var i = 0; i < 16; i++) {
        damage[i] = (0, util_2.getFinalDamage)(baseDamage, i, typeEffectiveness, applyBurn, stabMod, finalMod, protect);
    }
    if (move.dropsStats && move.timesUsed > 1) {
        var simpleMultiplier = attacker.hasAbility("Simple") ? 2 : 1;
        desc.moveTurns = "over ".concat((_17 = move.timesUsed) === null || _17 === void 0 ? void 0 : _17.toString(), " turns");
        var hasWhiteHerb = attacker.hasItem("White Herb");
        var usedWhiteHerb = false;
        var dropCount = attacker.boosts[attackStat];
        var _loop_1 = function (times) {
            var newAttack = (0, util_2.getModifiedStat)(attack, dropCount);
            var damageMultiplier = 0;
            damage = damage.map(function (affectedAmount) {
                if (times) {
                    var newBaseDamage = (0, util_2.getBaseDamage)(attacker.level, basePower, newAttack, defense);
                    var newFinalDamage = (0, util_2.getFinalDamage)(newBaseDamage, damageMultiplier, typeEffectiveness, applyBurn, stabMod, finalMod, protect);
                    damageMultiplier++;
                    return affectedAmount + newFinalDamage;
                }
                return affectedAmount;
            });
            if (attacker.hasAbility("Contrary")) {
                dropCount = Math.min(6, dropCount + move.dropsStats);
                desc.attackerAbility = attacker.ability;
            }
            else {
                dropCount = Math.max(-6, dropCount - move.dropsStats * simpleMultiplier);
                if (attacker.hasAbility("Simple")) {
                    desc.attackerAbility = attacker.ability;
                }
            }
            if (hasWhiteHerb &&
                attacker.boosts[attackStat] < 0 &&
                !usedWhiteHerb) {
                dropCount += move.dropsStats * simpleMultiplier;
                usedWhiteHerb = true;
                desc.attackerItem = attacker.item;
            }
        };
        for (var times = 0; times < move.timesUsed; times++) {
            _loop_1(times);
        }
    }
    desc.attackBoost = move.named("Foul Play")
        ? defender.boosts[attackStat]
        : attacker.boosts[attackStat];
    result.damage = childDamage ? [damage, childDamage] : damage;
    if (field.hasTerrain("Corrosive Mist") &&
        move.named("Eruption", "Fire Pledge", "Flame Burst", "Heat Wave", "Incinerate", "Lava Plume", "Mind Blown", "Searing Shot", "Inferno Overdrive", "Explosion", "Self-Destruct")) {
        var lostHP = 0;
        if (defender.hasAbility("Damp", "Flash Fire") ||
            field.defenderSide.isProtected) {
            return concertRoll(result);
        }
        else if (defender.hasAbility("Sturdy") &&
            defender.curHP() == defender.maxHP()) {
            lostHP = defender.maxHP();
            result.damage = lostHP - 1;
            return concertRoll(result);
        }
        else {
            lostHP = defender.maxHP();
            result.damage = lostHP;
            return concertRoll(result);
        }
    }
    if (field.hasTerrain("Mirror") &&
        move.named("Boomburst", "Bulldoze", "Earthquake", "Explosion", "Hyper Voice", "Magnitude", "Self-Destruct", "Tectonic Rage")) {
        var lostHP_1 = 0;
        if (defender.hasAbility("Battle Armor", "Shell Armor") ||
            field.defenderSide.isProtected) {
            return concertRoll(result);
        }
        else if (move.named("Magnitude")) {
            lostHP_1 = Math.floor(defender.maxHP() / 2);
            var lostHP4 = damage;
            var lostHP5 = damage.map(function (num) {
                return Math.floor(num * 3 + lostHP_1);
            });
            var lostHP6 = damage.map(function (num) {
                return Math.floor(num * 5 + lostHP_1);
            });
            var lostHP7 = damage.map(function (num) {
                return Math.floor(num * 7 + lostHP_1);
            });
            var lostHP8 = damage.map(function (num) {
                return Math.floor(num * 9 + lostHP_1);
            });
            var lostHP9 = damage.map(function (num) {
                return Math.floor(num * 11 + lostHP_1);
            });
            var lostHP10 = damage.map(function (num) {
                return Math.floor(num * 15 + lostHP_1);
            });
            var finaldmg = lostHP4.concat(lostHP5, lostHP6, lostHP7, lostHP8, lostHP9, lostHP10);
            result.damage = finaldmg;
            return concertRoll(result);
        }
        else {
            lostHP_1 = Math.floor(defender.maxHP() / 2);
            var finaldmg = damage.map(function (num) {
                return num + lostHP_1;
            });
            result.damage = finaldmg;
            return concertRoll(result);
        }
    }
    if (move.named("Magnitude")) {
        var lostHP4 = damage;
        var lostHP5 = damage.map(function (num) {
            return Math.floor(num * 3);
        });
        var lostHP6 = damage.map(function (num) {
            return Math.floor(num * 5);
        });
        var lostHP7 = damage.map(function (num) {
            return Math.floor(num * 7);
        });
        var lostHP8 = damage.map(function (num) {
            return Math.floor(num * 9);
        });
        var lostHP9 = damage.map(function (num) {
            return Math.floor(num * 11);
        });
        var lostHP10 = damage.map(function (num) {
            return Math.floor(num * 15);
        });
        result.damage = lostHP4.concat(lostHP5, lostHP6, lostHP7, lostHP8, lostHP9, lostHP10);
        exports.magdmg = lostHP4.concat(lostHP5, lostHP5, lostHP6, lostHP6, lostHP6, lostHP6, lostHP7, lostHP7, lostHP7, lostHP7, lostHP7, lostHP7, lostHP8, lostHP8, lostHP8, lostHP8, lostHP9, lostHP9, lostHP10);
        exports.magdmg.sort(function (a, b) {
            return a - b;
        });
        return concertRoll(result);
    }
    return concertRoll(result);
}
exports.calculateSMSSSV = calculateSMSSSV;
function concertRoll(result) {
    if (result.field.hasTerrain("Concert Venue") && (result.field.concertHype === 0 || result.field.concertHype === 3)) {
        var select = function (rolls) { return rolls.map(function () { return result.field.concertHype === 0 ? Math.min.apply(Math, __spreadArray([], __read(rolls), false)) : Math.max.apply(Math, __spreadArray([], __read(rolls), false)); }); };
        if (Array.isArray(result.damage))
            result.damage = Array.isArray(result.damage[0]) ? result.damage.map(select) : select(result.damage);
        if (result.move.named("Magnitude"))
            exports.magdmg = result.damage;
    }
    return result;
}
function calculateBasePowerSMSS(gen, attacker, defender, move, field, hasAteAbilityTypeChange, desc) {
    var _a;
    var turnOrder = attacker.stats.spe > defender.stats.spe ? "first" : "last";
    var basePower;
    switch (move.name) {
        case "Nature Power":
            move.category = "Special";
            move.secondaries = true;
            switch (field.terrain) {
                case "Ashen Beach":
                    basePower = 0;
                    desc.moveName = "Meditate";
                    break;
                case "Big Top":
                    basePower = 110;
                    move.category = "Physical";
                    desc.moveName = "Acrobatics";
                    break;
                case "Burning":
                    basePower = 90;
                    desc.moveName = "Flamethrower";
                    break;
                case "Cave":
                    basePower = 60;
                    move.category = "Physical";
                    desc.moveName = "Rock Tomb";
                    break;
                case "Corrosive":
                    basePower = 40;
                    desc.moveName = "Acid Spray";
                    break;
                case "Corrosive Mist":
                    basePower = 130;
                    desc.moveName = "Venoshock";
                    break;
                case "Crystal Fire":
                case "Crystal Water":
                case "Crystal Grass":
                case "Crystal Psychic":
                    basePower = 80;
                    desc.moveName = "Power Gem";
                    break;
                case "Dark Crystal":
                    basePower = 80;
                    desc.moveName = "Dark Pulse";
                    break;
                case "Desert":
                    basePower = 35;
                    move.category = "Physical";
                    desc.moveName = "Sand Tomb";
                    break;
                case "Dragon's Den":
                    basePower = 85;
                    desc.moveName = "Dragon Pulse";
                    break;
                case "Chess Board":
                    basePower = 60;
                    desc.moveName = "Ancient Power";
                    break;
                case "Electric":
                    basePower = 90;
                    desc.moveName = "Thunderbolt";
                    break;
                case "Factory":
                    basePower = 100;
                    move.category = "Physical";
                    desc.moveName = "Gear Grind";
                    break;
                case "Fairy Tale":
                    basePower = 85;
                    move.overrideDefensiveStat = "def";
                    desc.moveName = "Secret Sword";
                    break;
                case "Flower Garden 1":
                case "Flower Garden 2":
                case "Flower Garden 3":
                case "Flower Garden 4":
                    basePower = 0;
                    desc.moveName = "Growth";
                    break;
                case "Flower Garden 5":
                    basePower = 90;
                    move.category = "Physical";
                    desc.moveName = "Petal Blizzard";
                    break;
                case "Forest":
                    basePower = 120;
                    move.category = "Physical";
                    desc.moveName = "Wood Hammer";
                    break;
                case "Glitch":
                    basePower = 0;
                    desc.moveName = "Metronome";
                    break;
                case "Grassy":
                    basePower = 90;
                    desc.moveName = "Energy Ball";
                    break;
                case "Holy":
                    basePower = 100;
                    desc.moveName = "Judgment";
                    break;
                case "Icy":
                    basePower = 90;
                    desc.moveName = "Ice Beam";
                    break;
                case "Inverse":
                    basePower = 0;
                    desc.moveName = "Trick Room";
                    break;
                case "Mirror":
                    basePower = 65;
                    desc.moveName = "Mirror Shot";
                    break;
                case "Misty":
                    basePower = 70;
                    desc.moveName = "Mist Ball";
                    break;
                case "Mountain":
                    basePower = 75;
                    move.category = "Physical";
                    desc.moveName = "Rock Slide";
                    break;
                case "Murkwater":
                    basePower = 95;
                    desc.moveName = "Sludge Wave";
                    break;
                case "New World":
                    basePower = 100;
                    desc.moveName = "Spacial Rend";
                    break;
                case "Psychic":
                    basePower = 90;
                    desc.moveName = "Psychic";
                    break;
                case "Rainbow":
                    basePower = 65;
                    desc.moveName = "Aurora Beam";
                    break;
                case "Rocky":
                    basePower = 40;
                    move.category = "Physical";
                    desc.moveName = "Rock Smash";
                    break;
                case "Short-Circuit 0.5":
                case "Short-Circuit 0.8":
                case "Short-Circuit 1.2":
                case "Short-Circuit 1.5":
                case "Short-Circuit 2":
                    basePower = 80;
                    desc.moveName = "Discharge";
                    break;
                case "Snowy Mt":
                    basePower = 60;
                    move.category = "Physical";
                    desc.moveName = "Avalanche";
                    break;
                case "Starlight":
                    basePower = 95;
                    desc.moveName = "Moonblast";
                    break;
                case "Superheated":
                    basePower = 95;
                    desc.moveName = "Heat Wave";
                    break;
                case "Swamp":
                    basePower = 90;
                    desc.moveName = "Muddy Water";
                    break;
                case "Underwater":
                    basePower = 60;
                    desc.moveName = "Water Pulse";
                    break;
                case "Wasteland":
                    basePower = 120;
                    move.category = "Physical";
                    desc.moveName = "Gunk Shot";
                    break;
                case "Water":
                    basePower = 35;
                    desc.moveName = "Whirlpool";
                    break;
                default:
                    basePower = 80;
                    desc.moveName = "Tri Attack";
            }
            break;
        case "Plasma Fists":
            basePower = move.bp;
            if (!field.hasTerrain("Underwater", "New World") &&
                !attacker.hasItem("Everstone")) {
                basePower = move.bp * 1.3;
            }
            desc.moveBP = basePower;
            break;
        case "Stoked Sparksurfer":
        case "Genesis Supernova":
            basePower =
                move.bp * (field.hasTerrain("Underwater", "New World") ? 1 : 1.3);
            desc.moveBP = basePower;
            break;
        case "Bloom Doom":
            basePower =
                move.bp *
                    (field.hasTerrain("Underwater", "New World", "Forest", "Flower Garden 1", "Flower Garden 2", "Flower Garden 3", "Flower Garden 4", "Flower Garden 5")
                        ? 1
                        : 1.3);
            desc.moveBP = basePower;
            break;
        case "Eruption":
            basePower = Math.max(1, Math.floor((150 * attacker.curHP()) / attacker.maxHP()));
            desc.moveBP = basePower;
            break;
        case "Acrobatics":
            basePower =
                move.bp * (attacker.hasItem("Flying Gem") || !attacker.item ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Payback":
            basePower = move.bp * (turnOrder === "last" ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Fishious Rend":
        case "Bolt Beak":
            basePower = move.bp * (turnOrder !== "last" ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Pursuit":
            var switching = field.defenderSide.isSwitching === "out";
            basePower = move.bp * (switching ? 2 : 1);
            if (switching)
                desc.isSwitching = "out";
            desc.moveBP = basePower;
            break;
        case "Electro Ball":
            var r = Math.floor(attacker.stats.spe / defender.stats.spe);
            basePower = r >= 4 ? 150 : r >= 3 ? 120 : r >= 2 ? 80 : r >= 1 ? 60 : 40;
            if (defender.stats.spe === 0)
                basePower = 40;
            desc.moveBP = basePower;
            break;
        case "Gyro Ball":
            basePower = Math.min(150, Math.floor((25 * defender.stats.spe) / attacker.stats.spe) + 1);
            if (attacker.stats.spe === 0)
                basePower = 1;
            desc.moveBP = basePower;
            break;
        case "Punishment":
            basePower = Math.min(200, 60 + 20 * (0, util_2.countBoosts)(gen, defender.boosts));
            desc.moveBP = basePower;
            break;
        case "Topsy-Turvy":
        case "Low Kick":
            var we = defender.weightkg * (0, util_2.getWeightFactor)(defender) * (field.hasTerrain("Deep Earth") ? (defender.hasItem("Telluric Seed") ? 4 : 2) : 1);
            basePower =
                we >= 200
                    ? 120
                    : we >= 100
                        ? 100
                        : we >= 50
                            ? 80
                            : we >= 25
                                ? 60
                                : we >= 10
                                    ? 40
                                    : 20;
            desc.moveBP = basePower;
            break;
        case "Grass Knot":
            var w = defender.weightkg * (0, util_2.getWeightFactor)(defender) * (field.hasTerrain("Deep Earth") ? (defender.hasItem("Telluric Seed") ? 4 : 2) : 1);
            basePower =
                w >= 200
                    ? 120
                    : w >= 100
                        ? 100
                        : w >= 50
                            ? 80
                            : w >= 25
                                ? 60
                                : w >= 10
                                    ? 40
                                    : 20;
            if (field.hasTerrain("Corrosive")) {
                basePower *= 2;
                desc.terrain = field.terrain;
            }
            desc.moveBP = basePower;
            break;
        case "Hex":
            basePower =
                move.bp * (defender.status || defender.hasAbility("Comatose") ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Heat Crash":
        case "Heavy Slam":
            var wr = (attacker.weightkg * (0, util_2.getWeightFactor)(attacker)) /
                (defender.weightkg * (0, util_2.getWeightFactor)(defender));
            if (field.hasTerrain("Deep Earth"))
                wr *= 2 * (attacker.hasItem("Telluric Seed") ? 2 : 1) / (defender.hasItem("Telluric Seed") ? 2 : 1);
            basePower =
                wr >= 5 ? 120 : wr >= 4 ? 100 : wr >= 3 ? 80 : wr >= 2 ? 60 : 40;
            desc.moveBP = basePower;
            break;
        case "Power Trip":
        case "Stored Power":
            basePower = 20 + (field.hasTerrain("Frozen Dimensional") && move.named("Power Trip") ? 40 : 20) * (0, util_2.countBoosts)(gen, attacker.boosts);
            desc.moveBP = basePower;
            break;
        case "Assurance":
            basePower =
                move.bp * (defender.hasAbility("Parental Bond (Child)") ? 2 : 1);
            break;
        case "Wake-Up Slap":
            basePower =
                move.bp *
                    (defender.hasStatus("slp") || defender.hasAbility("Comatose") ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Smelling Salts":
            basePower = move.bp * (defender.hasStatus("par") ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Weather Ball":
            basePower =
                move.bp * (field.weather && !field.hasWeather("Strong Winds") ? 2 : 1);
            if (field.hasWeather("Sun", "Harsh Sunshine", "Rain", "Heavy Rain") &&
                attacker.hasItem("Utility Umbrella"))
                basePower = move.bp;
            if (field.hasTerrain("Rainbow"))
                basePower = move.bp * 2;
            desc.moveBP = basePower;
            break;
        case "Terrain Pulse":
            basePower =
                move.bp * ((0, util_2.isGrounded)(attacker, field) && field.terrain ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Rising Voltage":
            basePower =
                move.bp *
                    ((0, util_2.isGrounded)(defender, field) && (field.hasTerrain("Electric") || field.overlay === "Electric") ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Fling":
            basePower = (0, items_1.getFlingPower)(attacker.item);
            desc.moveBP = basePower;
            desc.attackerItem = attacker.item;
            break;
        case "Dragon Energy":
        case "Water Spout":
            basePower = Math.max(1, Math.floor((150 * attacker.curHP()) / attacker.maxHP()));
            desc.moveBP = basePower;
            break;
        case "Reversal":
        case "Flail":
            var p = Math.floor((48 * attacker.curHP()) / attacker.maxHP());
            basePower =
                p <= 1
                    ? 200
                    : p <= 4
                        ? 150
                        : p <= 9
                            ? 100
                            : p <= 16
                                ? 80
                                : p <= 32
                                    ? 40
                                    : 20;
            desc.moveBP = basePower;
            break;
        case "Natural Gift":
            if ((_a = attacker.item) === null || _a === void 0
                ? void 0
                : _a.includes("Berry")) {
                var gift = (0, items_1.getNaturalGift)(gen, attacker.item);
                basePower = gift.p;
                desc.attackerItem = attacker.item;
                desc.moveBP = move.bp;
            }
            else {
                basePower = move.bp;
            }
            break;
        case "Water Shuriken":
            basePower =
                attacker.named("Greninja-Ash") && attacker.hasAbility("Battle Bond")
                    ? 20
                    : 15;
            desc.moveBP = basePower;
            break;
        case "Triple Axel":
            basePower = move.hits === 2 ? 30 : move.hits === 3 ? 40 : 20;
            desc.moveBP = basePower;
            break;
        case "Triple Kick":
            basePower = move.hits === 2 ? 15 : move.hits === 3 ? 30 : 10;
            desc.moveBP = basePower;
            break;
        case "Wring Out":
        case "Crush Grip":
            basePower =
                100 * Math.floor((defender.curHP() * 4096) / defender.maxHP());
            basePower =
                Math.floor(Math.floor((120 * basePower + 2048 - 1) / 4096) / 100) || 1;
            desc.moveBP = basePower;
            break;
        default:
            basePower = move.bp;
    }
    if (move.named("Fever Pitch"))
        basePower = [40, 50, 65, 70, 85, 100, 130][field.feverPitchVolume - 5];
    if (field.hasTerrain("Concert Venue") && (field.concertHype === 0 || field.concertHype === 3)) {
        var limits = {
            "Fever Pitch": [40, 130], "Crush Grip": [1, 120], "Wring Out": [1, 120], "Dragon Energy": [1, 150], "Eruption": [1, 150], "Water Spout": [1, 150],
            "Electro Ball": [40, 150], "Gyro Ball": [1, 150], "Flail": [20, 200], "Reversal": [20, 200],
            "Fling": [10, 130], "Frustration": [1, 102], "Return": [1, 102], "Grass Knot": [20, 120], "Low Kick": [20, 120],
            "Heat Crash": [40, 120], "Heavy Slam": [40, 120], "Natural Gift": [60, 100], "Spit Up": [100, 300], "Trump Card": [40, 200]
        };
        var range = limits[move.name];
        if (range)
            basePower = range[field.concertHype === 0 ? 0 : 1];
    }
    switch (field.terrain) {
        case "Ashen Beach":
            if (move.named("Mud Barrage", "Mud Bomb", "Mud Shot", "Mud-Slap", "Sand Tomb")) {
                basePower *= 2;
            }
            else if (move.named("HP", "Hidden Power") ||
                move.name.startsWith("HP ") ||
                move.name.startsWith("Hidden Power ") ||
                move.named("Strength", "Brine", "Clangorous Soulblaze", "Crabhammer", "Land's Wrath", "Muddy Water", "Razor Shell", "Sandsear Storm", "Scorching Sands", "Shell Side Arm", "Shell Trap", "Smelling Salts", "Surf", "Thousand Waves", "Wave Crash")) {
                basePower *= 1.5;
            }
            else if (move.named("Aura Sphere", "Focus Blast", "Focus Punch", "Stored Power", "Zen Headbutt")) {
                basePower *= 1.3;
            }
            if (move.named("Psychic")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Big Top":
            if (isHighStriker(move)) {
                var roll = Math.max(1, Math.min(15, field.highStrikerRoll || 1));
                if (attacker.hasAbility("Guts", "Huge Power", "Pure Power", "Sheer Force"))
                    roll = roll < 9 ? 14 : 15;
                roll += attacker.boosts.atk;
                basePower *= roll >= 15 ? 3 : roll >= 13 ? 2 : roll >= 9 ? 1.5 : roll >= 3 ? 1 : 0.5;
            }
            if (move.named("Acrobatics", "Nature Power")) {
                basePower = 110;
            }
            if (move.flags.sound) {
                basePower *= 1.5;
            }
            if (move.named("Acrobatics", "Nature Power", "Aqua Step", "Drum Beating", "Fiery Dance", "Fire Lash", "First Impression", "Flower Trick", "Fly", "Petal Dance", "Power Whip", "Revelation Dance", "Vine Whip", "Make It Rain", "Pay Day")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Burning":
            if (move.named("Clear Smog", "Smog")) {
                basePower *= 2;
            }
            else if (move.named("Rock Slide", "Smack Down", "Thousand Arrows", "Infernal Parade")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Fire") && (0, util_2.isGrounded)(attacker, field)) {
                basePower *= 1.5;
            }
            if ((move.hasType("Grass") && (0, util_2.isGrounded)(defender, field)) ||
                move.hasType("Ice")) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Cave":
            if (move.named("Sky Drop")) {
                basePower *= 0;
            }
            else if (move.named("Rock Tomb", "Nature Power", "Hyper Drill", "Drill Run", "Drum Beating")) {
                basePower *= 1.5;
            }
            if (move.hasType("Rock") || move.flags.sound) {
                basePower *= 1.5;
            }
            if (move.hasType("Flying") && !move.flags.contact) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Chess Board":
            if (move.named("Ancient Power", "Barrage", "Psychic", "Secret Power", "Strength", "Continental Crush", "Shattered Psyche", "Fake Out", "Feint", "Feint Attack", "First Impression", "Nature Power", "Shadow Sneak", "Smart Strike", "Sucker Punch", "Kowtow Cleave", "Thunderclap", "Upper Hand")) {
                basePower *= 1.5;
            }
            if (move.named("Barrage"))
                basePower *= 2;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Corrosive":
            if (move.named("Acid", "Acid Spray", "Snap Trap", "Nature Power")) {
                basePower *= 2;
            }
            else if (move.named("Apple Acid", "Mud Bomb", "Mud Shot", "Mud-Slap", "Muddy Water", "Smack Down", "Thousand Arrows", "Whirlpool")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Corrosive Mist":
            if (move.named("Apple Acid", "Bubble", "Bubble Beam", "Sparkling Aria", "Acid Spray", "Clear Smog", "Smog")) {
                basePower *= 1.5;
            }
            if (move.hasType("Fire")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Crystal Fire":
        case "Crystal Water":
        case "Crystal Grass":
        case "Crystal Psychic":
            if (move.named("Judgment", "Multi-Attack", "Prismatic Laser", "Rock Climb", "Strength", "Ancient Power", "Diamond Storm", "Luster Purge", "Power Gem", "Rock Smash", "Rock Tomb"))
                basePower *= 1.5;
            else if (move.named("Aurora Beam", "Dazzling Gleam", "Doom Desire", "Flash Cannon", "Menacing Moonraze Maelstrom", "Mirror Beam", "Mirror Shot", "Moongeist Beam", "Photon Geyser", "Signal Beam", "Techno Blast"))
                basePower *= 1.3;
            if (move.hasType("Rock", "Dragon"))
                basePower *= 1.5;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Dark Crystal":
            if (move.named("Prismatic Laser"))
                basePower *= 2;
            else if (move.named("Aurora Beam", "Black Hole Eclipse", "Dark Pulse", "Dazzling Gleam", "Diamond Storm", "Doom Desire", "Flash Cannon", "Lumina Crash", "Luster Purge", "Menacing Moonraze Maelstrom", "Mirror Beam", "Mirror Shot", "Moongeist Beam", "Night Daze", "Night Slash", "Photon Geyser", "Power Gem", "Shadow Ball", "Shadow Bone", "Shadow Claw", "Shadow Force", "Shadow Punch", "Shadow Sneak", "Signal Beam", "Techno Blast", "Tera Starstorm"))
                basePower *= 1.5;
            else if (move.named("Light That Burns the Sky"))
                basePower *= 0.5;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Desert":
            if (move.named("Bone Club", "Bone Rush", "Bonemerang", "Shadow Bone", "Hydro Steam", "Scald", "Steam Eruption", "Scorching Sands", "Sandsear Storm", "Burn Up", "Dig", "Heat Wave", "Needle Arm", "Pin Missile", "Sand Tomb", "Nature Power", "Solar Beam", "Solar Blade", "Thousand Waves", "Searing Sunraze Smash")) {
                basePower *= 1.5;
            }
            if ((move.hasType("Water") && (0, util_2.isGrounded)(attacker, field) && !move.named("Hydro Steam", "Scald", "Steam Eruption")) ||
                (move.hasType("Electric") && (0, util_2.isGrounded)(defender, field))) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Dragon's Den":
            if (move.named("Smack Down", "Thousand Arrows", "Dragon Ascent", "Luster Purge", "Mist Ball"))
                basePower *= 2;
            else if (move.named("Pay Day", "Make It Rain", "Rock Climb", "Strength", "Diamond Storm", "Matrix Shot", "Power Gem", "Earth Power", "Lava Plume", "Magma Drift", "Magma Storm", "Shell Trap", "Tera Starstorm", "Mega Kick", "Stomping Tantrum"))
                basePower *= 1.5;
            if (move.hasType("Dragon", "Fire"))
                basePower *= 1.5;
            if (move.hasType("Rock"))
                basePower *= 1.3;
            if (move.hasType("Water", "Ice"))
                basePower *= 0.5;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Electric":
            if (move.named("Focus Punch")) {
                basePower *= 0;
            }
            else if (move.named("Magnet Bomb")) {
                basePower *= 2;
            }
            else if (move.named("Explosion", "Hurricane", "Muddy Water", "Self-Destruct", "Smack Down", "Surf", "Thousand Arrows", "Hydro Vortex", "Wildbolt Storm", "Psyblade")) {
                basePower *= 1.5;
            }
            if ((0, util_2.isGrounded)(attacker, field) && move.hasType("Electric")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Factory":
            if (move.named("Double Iron Bash", "Flash Cannon", "Gear Grind", "Nature Power", "Gyro Ball", "Magnet Bomb")) {
                basePower *= 2;
            }
            else if (move.named("Spin Out", "Steamroller", "Super U.M.D. Move", "Techno Blast")) {
                basePower *= 1.5;
            }
            if (move.hasType("Electric")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Fairy Tale":
            if (move.hasType("Dragon"))
                basePower *= 2;
            if (move.named("Draining Kiss", "Mist Ball"))
                basePower *= 2;
            else if (move.named("Ancient Power", "Armor Cannon", "Eerie Spell", "Fleur Cannon", "Magical Leaf", "Menacing Moonraze Maelstrom", "Moongeist Beam", "Mystical Fire", "Oceanic Operetta", "Relic Song", "Sparkling Aria", "Smart Strike", "Behemoth Bash"))
                basePower *= 1.5;
            if (move.flags.slicing)
                basePower *= 1.5;
            if (move.hasType("Fairy", "Steel"))
                basePower *= 1.5;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Flower Garden 1":
        case "Flower Garden 2":
        case "Flower Garden 3":
        case "Flower Garden 4":
        case "Flower Garden 5":
            if (move.named("Cut") && !field.hasTerrain("Flower Garden 1")) {
                basePower *= 1.5;
            }
            else if (move.named("Petal Blizzard", "Nature Power", "Fleur Cannon", "Petal Dance")) {
                if (field.hasTerrain("Flower Garden 3")) {
                    basePower *= 1.2;
                }
                else if (field.hasTerrain("Flower Garden 4", "Flower Garden 5")) {
                    basePower *= 1.5;
                }
            }
            if (move.hasType("Grass")) {
                if (field.hasTerrain("Flower Garden 2")) {
                    basePower *= 1.1;
                }
                else if (field.hasTerrain("Flower Garden 3")) {
                    basePower *= 1.3;
                }
                else if (field.hasTerrain("Flower Garden 4")) {
                    basePower *= 1.5;
                }
                else if (field.hasTerrain("Flower Garden 5")) {
                    basePower *= 2;
                }
            }
            else if (move.hasType("Bug")) {
                if (field.hasTerrain("Flower Garden 3")) {
                    basePower *= 1.5;
                }
                else if (field.hasTerrain("Flower Garden 4", "Flower Garden 5")) {
                    basePower *= 2;
                }
            }
            else if (move.hasType("Fire") &&
                field.hasTerrain("Flower Garden 3", "Flower Garden 4", "Flower Garden 5")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Forest":
            if (move.named("Cut"))
                basePower *= 2;
            if (move.named("Air Cutter", "Air Slash", "Breaking Swipe", "Fury Cutter", "Gale Strike", "Psycho Cut", "Slash", "Attack Order", "Branch Poke", "Electroweb", "Grav Apple"))
                basePower *= 1.5;
            if (move.named("Muddy Water", "Surf"))
                basePower *= 0.5;
            if (move.hasType("Grass") || (move.hasType("Bug") && move.category === "Special"))
                basePower *= 1.5;
            if (attacker.hasAbility("Jungle Beat") && move.flags.sound)
                basePower *= 1.5;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Glitch":
            if (move.hasType("Psychic")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Grassy":
            if (move.named("Fairy Wind", "Gust", "Icy Wind", "Ominous Wind", "Razor Wind", "Silver Wind", "Twister", "Grass Knot")) {
                basePower *= 1.5;
            }
            else if (move.named("Bulldoze", "Earthquake", "Magnitude", "Muddy Water", "Surf")) {
                basePower *= 0.5;
            }
            if ((0, util_2.isGrounded)(attacker, field) && move.hasType("Grass")) {
                basePower *= 1.5;
            }
            if ((0, util_2.isGrounded)(defender, field) && move.hasType("Fire")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Holy":
            if (move.named("Ancient Power", "Extreme Speed", "Judgment", "Nature Power", "Magical Leaf", "Mystical Fire", "Return", "Sacred Fire", "Sacred Sword")) {
                basePower *= 1.5;
            }
            else if (move.named("Aeroblast", "Behemoth Bash", "Behemoth Blade", "Crush Grip", "Diamond Storm", "Dragon Ascent", "Doom Desire", "Dynamax Cannon", "Eternabeam", "Fleur Cannon", "Genesis Supernova", "Hyperspace Hole", "Land's Wrath", "Luster Purge", "Menacing Moonraze Maelstrom", "Mist Ball", "Moongeist Beam", "Multipulse", "Origin Pulse", "Precipice Blades", "Prismatic Laser", "Psycho Boost", "Psystrike", "Relic Song", "Roar of Time", "Searing Sunraze Smash", "Secret Sword", "Spacial Rend", "Sunsteel Strike")) {
                basePower *= 1.3;
            }
            if (move.hasType("Normal", "Fairy") && move.category === "Special") {
                basePower *= 1.5;
            }
            else if (move.hasType("Psychic", "Dragon")) {
                basePower *= 1.2;
            }
            else if (move.hasType("Ghost") ||
                (move.hasType("Dark") && move.category === "Special")) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Icy":
            if (move.named("Hydro Steam", "Scald", "Steam Eruption")) {
                basePower *= 0.5;
            }
            if (move.named("Bitter Malice", "Chilling Water"))
                basePower *= 1.5;
            if (move.hasType("Ice")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Fire")) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Inverse":
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Mirror":
            if (move.named("Mirror Shot", "Nature Power")) {
                basePower *= 2;
            }
            else if (move.named("Aurora Beam", "Dazzling Gleam", "Doom Desire", "Flash Cannon", "Luster Purge", "Photon Geyser", "Prismatic Laser", "Signal Beam", "Techno Blast", "Ligh That Burns the Sky")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Misty":
            if (move.named("Dark Pulse", "Night Daze", "Shadow Ball"))
                basePower *= 0.5;
            if (move.named("Aura Sphere", "Clear Smog", "Doom Desire", "Hydro Steam", "Icy Wind", "Magical Leaf", "Mist Ball", "Nature Power", "Moongeist Beam", "Mystical Fire", "Silver Wind", "Smog", "Springtide Storm", "Steam Eruption", "Strange Steam"))
                basePower *= 1.5;
            if (move.hasType("Fairy"))
                basePower *= 1.5;
            if (move.hasType("Dragon"))
                basePower *= 0.5;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Mountain":
            if (move.named("Avalanche", "Mountain Gale", "Circle Throw", "Eruption", "Fairy Wind", "Hyper Voice", "Icy Wind", "Ominous Wind", "Razor Wind", "Silver Wind", "Storm Throw", "Thunder", "Twister", "Vital Throw")) {
                basePower *= 1.5;
            }
            if (move.named("Fairy Wind", "Gust", "Icy Wind", "Ominous Wind", "Razor Wind", "Silver Wind", "Twister") &&
                field.hasWeather("Strong Winds")) {
                basePower *= 1.5;
            }
            if (move.hasType("Flying") &&
                move.category == "Special" &&
                field.hasWeather("Strong Winds")) {
                basePower *= 1.5;
            }
            if (move.hasType("Rock", "Flying")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Murkwater":
            if (move.named("Mud Barrage", "Mud Bomb", "Mud Shot", "Mud-Slap", "Thousand Waves", "Acid", "Acid Spray", "Brine", "Smack Down", "Apple Acid"))
                basePower *= 1.5;
            if (move.hasType("Water", "Poison"))
                basePower *= 1.5;
            else if (move.hasType("Electric"))
                basePower *= 1.3;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "New World":
            if (move.named("Doom Desire")) {
                basePower *= 4;
            }
            else if (move.named("Ancient Power", "Comet Punch", "Draco Meteor", "Future Sight", "Hyperspace Fury", "Hyperspace Hole", "Meteor Beam", "Light That Burns the Sky", "Meteor Mash", "Moonblast", "Spacial Rend", "Nature Power", "Swift", "Vacuum Wave", "Black Hole Eclipse")) {
                basePower *= 2;
            }
            else if (move.named("Aeroblast", "Aurora Beam", "Bolt Strike", "Blue Flare", "Core Enforcer", "Crush Grip", "Dazzling Gleam", "Diamond Storm", "Dragon Ascent", "Earth Power", "Eruption", "Flash Cannon", "Fleur Cannon", "Freeze Shock", "Fusion Bolt", "Fusion Flare", "Ice Burn", "Judgment", "Land's Wrath", "Luster Purge", "Magma Storm", "Mind Blown", "Mirror Beam", "Mirror Shot", "Mist Ball", "Moongeist Beam", "Multi-Attack", "Oblivion Wing", "Origin Pulse", "Photon Geyser", "Plasma Fists", "Power Gem", "Precipice Blades", "Prismatic Laser", "Psycho Boost", "Psystrike", "Relic Song", "Roar of Time", "Sacred Fire", "Sacred Sword", "Searing Shot", "Secret Sword", "Seed Flare", "Shadow Force", "Signal Beam", "Spectral Thief", "Steam Eruption", "Sunsteel Strike", "Techno Blast", "Thousand Arrows", "Thousand Waves", "V-Create", "Continental Crush", "Genesis Supernova", "Menacing Moonraze Maelstrom", "Searing Sunraze Smash", "Soul-Stealing 7-Star Strike")) {
                basePower *= 1.5;
            }
            else if (move.named("Bulldoze", "Earthquake", "Magnitude")) {
                basePower *= 0.25;
            }
            if (move.hasType("Dark")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Psychic":
            if (move.named("Aura Sphere", "Focus Blast", "Hex", "Magical Leaf", "Mind Blown", "Moonblast", "Mystical Fire", "Secret Power") || move.name.startsWith("Hidden Power"))
                basePower *= 1.5;
            if ((0, util_2.isGrounded)(attacker, field) && move.hasType("Psychic"))
                basePower *= 1.5;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Rainbow":
            if (move.named("Aurora Beam", "Dazzling Gleam", "Dragon Pulse", "Fire Pledge", "Fleur Cannon", "Grass Pledge", "Heart Stamp", "Judgment", "Lumina Crash", "Mirror Beam", "Mist Ball", "Moonblast", "Mystical Fire", "Oceanic Operetta", "Prismatic Laser", "Relic Song", "Sacred Fire", "Secret Power", "Silver Wind", "Solar Beam", "Solar Blade", "Sparkling Aria", "Tri Attack", "Twinkle Tackle", "Water Pledge", "Weather Ball", "Zen Headbutt") ||
                move.name.startsWith("Hidden Power") || move.name.startsWith("HP"))
                basePower *= 1.5;
            if (move.named("Dark Pulse", "Never-Ending Nightmare", "Night Daze", "Shadow Ball"))
                basePower *= 0.5;
            if (move.hasType("Normal") && move.category === "Special")
                basePower *= 1.5;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Rocky":
            if (move.named("Rock Smash", "Nature Power")) {
                basePower *= 2;
            }
            else if (move.named("Bulldoze", "Earthquake", "Magnitude", "Rock Climb", "Strength", "Accelerock")) {
                basePower *= 1.5;
            }
            if (move.hasType("Rock")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Short-Circuit 2":
        case "Short-Circuit 0.5":
        case "Short-Circuit 0.8":
        case "Short-Circuit 1.2":
        case "Short-Circuit 1.5":
            if (move.named("Steel Beam"))
                basePower *= 1.667;
            if (move.named("Flash Cannon", "Gear Grind", "Gyro Ball", "Magnet Bomb", "Muddy Water", "Surf", "Dazzling Gleam", "Hydro Vortex", "Lumina Crash", "Super U.M.D. Move"))
                basePower *= 1.5;
            if (move.named("Night Slash", "Dark Pulse", "Night Daze", "Phantom Force", "Shadow Ball", "Shadow Bone", "Shadow Claw", "Shadow Force", "Shadow Punch", "Shadow Sneak"))
                basePower *= 1.3;
            if (move.named("Light That Burns the Sky"))
                basePower *= 0.5;
            if (move.hasType("Electric"))
                basePower *= field.overlay === "Electric" ? 2 : Number(field.terrain.split(" ")[1]);
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Snowy Mt":
            if (move.named("Icy Wind")) {
                basePower *= 2;
            }
            else if (move.named("Avalanche", "Bitter Malice", "Mountain Gale", "Nature Power", "Circle Throw", "Fairy Wind", "Glaciate", "Hyper Voice", "Ominous Wind", "Powder Snow", "Razor Wind", "Silver Wind", "Storm Throw", "Twister", "Vital Throw")) {
                basePower *= 1.5;
            }
            if (move.named("Fairy Wind", "Gust", "Icy Wind", "Ominous Wind", "Razor Wind", "Silver Wind", "Twister") &&
                field.hasWeather("Strong Winds")) {
                basePower *= 1.5;
            }
            else if (move.named("Scald", "Steam Eruption")) {
                basePower *= 0.5;
            }
            if (move.hasType("Flying") &&
                move.category == "Special" &&
                field.hasWeather("Strong Winds")) {
                basePower *= 1.5;
            }
            if (move.hasType("Rock", "Flying")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Ice")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Fire")) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Starlight":
            if (!field.weather || field.hasWeather("Strong Winds")) {
                if (move.named("Doom Desire"))
                    basePower *= 4;
                else if (move.named("Black Hole Eclipse", "Comet Punch", "Draco Meteor", "Hyperspace Fury", "Hyperspace Hole", "Light That Burns the Sky", "Menacing Moonraze Maelstrom", "Meteor Assault", "Meteor Beam", "Meteor Mash", "Moongeist Beam", "Spacial Rend", "Searing Sunraze Smash", "Sunsteel Strike", "Swift"))
                    basePower *= 2;
                else if (move.named("Aurora Beam", "Dazzling Gleam", "Flash Cannon", "Luster Purge", "Mirror Beam", "Mirror Shot", "Moonblast", "Night Daze", "Night Slash", "Photon Geyser", "Prismatic Laser", "Signal Beam", "Techno Blast", "Solar Beam"))
                    basePower *= 1.5;
                if (move.hasType("Dark", "Psychic"))
                    basePower *= 1.5;
                else if (move.hasType("Fairy"))
                    basePower *= 1.3;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Superheated":
            if (move.hasType("Fire", "Flying", "Rock")) {
                basePower *= 1.5;
            }
            if (move.hasType("Water") &&
                !move.named("Hydro Steam", "Scald", "Steam Eruption")) {
                basePower *= 0.9;
            }
            if (move.hasType("Ice")) {
                basePower *= 0.5;
            }
            if (field.hasWeather("Strong Winds") &&
                ((move.hasType("Flying") && move.category === "Special") ||
                    move.flags.wind)) {
                basePower *= 1.5;
            }
            if (move.named("Clear Smog", "Gust", "Icy Wind", "Ominous Wind", "Precipice Blades", "Razor Wind", "Silver Wind", "Smog", "Twister", "Thunder", "Hydro Steam", "Infernal Parade", "Scald", "Steam Eruption")) {
                basePower *= 1.5;
            }
            if (move.named("Eruption", "Nature Power", "Heat Wave", "Lava Plume", "Magma Drift", "Magma Storm")) {
                basePower *= 1.2;
            }
            if (move.named("Hydro Pump", "Hydro Vortex", "Muddy Water", "Oceanic Operetta", "Sparkling Aria", "Surf", "Water Pledge", "Water Spout")) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Swamp":
            if (move.hasType("Bug", "Grass", "Water"))
                basePower *= 1.3;
            if (move.hasType("Fire"))
                basePower *= 0.8;
            if (move.named("Smack Down", "Thousand Arrows", "Brine", "Gunk Shot", "Hydro Vortex", "Mud Barrage", "Mud Bomb", "Mud Shot", "Mud-Slap", "Muddy Water", "Savage Spin-Out", "Sludge Wave"))
                basePower *= 1.5;
            if (move.named("Bulldoze", "Earthquake", "Magnitude"))
                basePower *= 0.25;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Underwater":
            if (move.named("Anchor Shot", "Dragon Darts")) {
                basePower *= 2;
            }
            else if (move.named("Water Pulse", "Jet Punch", "Nature Power")) {
                basePower *= 1.5;
            }
            if (move.hasType("Fire")) {
                basePower *= 0;
            }
            else if (move.hasType("Electric")) {
                basePower *= 2;
            }
            else if (move.hasType("Water")) {
                basePower *= 1.5;
            }
            if (move.category === "Physical" &&
                !move.hasType("Water") && !attacker.hasType("Water")) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Wasteland":
            if (move.named("Spit Up")) {
                basePower *= 2;
            }
            else if (move.named("Mud Bomb", "Mud Shot", "Mud-Slap", "Power Whip", "Vine Whip")) {
                basePower *= 1.5;
            }
            else if (move.named("Gunk Shot", "Nature Power", "Octazooka", "Sludge", "Sludge Bomb", "Sludge Wave")) {
                basePower *= 1.2;
            }
            else if (move.named("Bulldoze", "Earthquake", "Magnitude")) {
                basePower *= 0.25;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Water":
            if (move.named("Dive", "Whirlpool", "Hydro Vortex", "Muddy Water", "Octazooka", "Origin Pulse", "Surf", "Sludge Wave", "Triple Dive"))
                basePower *= 1.2;
            if (move.hasType("Ground")) {
                basePower *= 0;
            }
            else if (move.hasType("Water") ||
                (move.hasType("Electric") && (0, util_2.isGrounded)(defender, field))) {
                basePower *= 1.5;
            }
            else if (move.hasType("Fire") && (0, util_2.isGrounded)(defender, field)) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Frozen Dimensional":
            if (move.hasType("Dark")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Ice")) {
                basePower *= 1.2;
            }
            if (move.named("Dark Pulse", "Hydro Pump", "Muddy Water", "Night Slash", "Surf", "Water Pulse")) {
                basePower *= 1.2;
            }
            if (move.named("Fiery Wrath", "Freezing Glare", "Lash Out", "Outrage", "Raging Fury", "Rage", "Roar of Time", "Stomping Tantrum", "Thrash")) {
                basePower *= 1.5;
            }
            if (move.named("Hyperspace Fury", "Hyperspace Hole")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Sky":
            if (move.hasType("Flying")) {
                basePower *= 1.5;
            }
            if (move.named("Dive", "Twister", "Aeroblast", "Bleakwind Storm", "Dragon Ascent", "Dragon Darts", "Esper Wing", "Fairy Wind", "Flying Press", "Grav Apple", "Icy Wind", "Ominous Wind", "Razor Wind", "Silver Wind", "Sky Uppercut", "Steel Wing", "Thunder", "Thunderbolt", "Thunder Shock")) {
                basePower *= 1.5;
            }
            if (move.named("Sandsear Storm", "Springtide Storm", "Wildbolt Storm")) {
                basePower *= 1.3;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Dimensional":
            if (move.hasType("Dark", "Shadow")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Ghost")) {
                basePower *= 1.2;
            }
            else if (move.hasType("Fairy")) {
                basePower *= 0.5;
            }
            if (move.named("Dynamax Cannon", "Eternabeam", "Hyperspace Fury", "Hyperspace Hole", "Roar of Time", "Shadow Force", "Spacial Rend", "Fiery Wrath", "Freezing Glare", "Lash Out", "Outrage", "Raging Fury", "Stomping Tantrum", "Thrash")) {
                basePower *= 1.5;
            }
            if (move.named("Dark Pulse", "Night Daze")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Infernal":
            if (move.named("Hex")) {
                basePower = move.bp * 2;
            }
            if (move.hasType("Dark", "Fire")) {
                basePower *= 1.5;
            }
            if (move.hasType("Water") ||
                (move.hasType("Fairy") && !move.named("Spirit Break"))) {
                basePower *= 0.5;
            }
            if (move.named("Punishment", "Smog", "Dream Eater")) {
                basePower *= 2;
            }
            if (move.named("Blast Burn", "Infernal Parade", "Inferno", "Inferno Overdrive", "Earth Power", "Precipice Blades", "Raging Fury")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Haunted":
            if (move.named("Infernal Parade")) {
                basePower = move.bp * 2;
            }
            if (move.hasType("Ghost")) {
                basePower *= 1.5;
            }
            if (move.named("Fire Spin", "Flame Burst", "Flame Charge", "Inferno", "Astonish", "Bone Club", "Bone Rush", "Bonemerang", "Burning Jealousy", "Bitter Blade", "Torch Song")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Bewitched Woods":
            if (move.hasType("Fairy", "Grass")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Dark")) {
                basePower *= 1.3;
            }
            if (move.named("Hex", "Mystical Fire", "Spirit Break")) {
                basePower *= 1.5;
            }
            if (move.named("Aurora Beam", "Bubble Beam", "Charge Beam", "Flash Cannon", "Hyper Beam", "Ice Beam", "Magical Leaf", "Mirror Beam", "Psybeam", "Signal Beam")) {
                basePower *= 1.4;
            }
            if (move.named("Dark Pulse", "Moonblast", "Night Daze")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Corrupted Cave":
            if (move.hasType("Poison")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Grass", "Rock")) {
                basePower *= 1.2;
            }
            if (move.hasType("Fairy") ||
                (move.hasType("Flying") && !move.flags.contact)) {
                basePower *= 0.5;
            }
            if (move.named("Apple Acid", "Seed Flare")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Colosseum":
            if (attacker.hasAbility("Skill Link") && move.hits > 1)
                basePower *= 1.2;
            if (move.named("Beat Up", "Fell Stinger", "Pay Day", "Pursuit", "Reversal")) {
                basePower *= 2;
            }
            else if (move.named("Bone Rush", "Bone Club", "Bonemerang", "Brutal Swing", "Bullet Punch", "Clanging Scales", "Electroweb", "First Impression", "Leaf Blade", "Meteor Assault", "Meteor Mash", "Night Slash", "Payback", "Punishment", "Psycho Cut", "Sacred Sword", "Secret Sword", "Smack Down", "Smart Strike", "Steamroller", "Submission", "Vine Whip")) {
                basePower *= 1.5;
            }
            else if (move.named("Anchor Shot", "Crabhammer", "Dragon Hammer", "Drill Peck", "Drill Run", "Fire Lash", "Ice Hammer", "Icicle Spear", "Power Whip", "Shadow Bone", "Spirit Shackle", "Storm Throw", "Sucker Punch", "Throat Chop", "Wood Hammer")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Back Alley":
            if (move.hasType("Dark") && move.category === "Physical") {
                basePower *= 1.5;
            }
            if (move.hasType("Bug", "Poison", "Steel")) {
                basePower *= 1.3;
            }
            else if (move.hasType("Fairy")) {
                basePower *= 0.5;
            }
            if (move.named("First Impression", "Beat Up", "Pay Day", "Shadow Sneak", "Smog", "Spectral Thief", "Steamroller", "Techno Blast", "Aerial Ace", "Air Cutter", "Air Slash", "Aqua Cutter", "Behemoth Blade", "Ceaseless Edge", "Cross Poison", "Cut", "Fury Cutter", "Hexing Slash", "Leaf Blade", "Night Slash", "Psycho Cut", "Razor Leaf", "Razor Shell", "Sacred Sword", "Slash and Burn", "Solar Blade", "Slash", "Stone Axe", "X-Scissor", "Branch Poke", "Drill Peck", "Drill Run", "False Surrender", "Fell Stinger", "Fury Attack", "Gilded Arrow", "Gilded Helix", "Glacial Lance", "Horn Attack", "Horn Leech", "Megahorn", "Needle Arm", "Peck", "Pin Missile", "Pluck", "Poison Jab", "Poison Sting", "Quicksilver Spear", "Twineedle", "Smart Strike")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "City":
            if (move.hasType("Normal") && move.category === "Physical") {
                basePower *= 1.5;
            }
            if (move.hasType("Bug", "Poison", "Steel")) {
                basePower *= 1.3;
            }
            else if (move.hasType("Fairy")) {
                basePower *= 0.7;
            }
            if (move.named("First Impression", "Beat Up", "Pay Day", "Smog", "Steamroller", "Techno Blast")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Deux Finalis":
            if (move.named("Smelling Salts")) {
                basePower = move.bp * 2;
            }
            if (move.hasType("Dark", "Dragon") ||
                (move.hasType("Normal") && !defender.named("Yveltal-Salt"))) {
                basePower *= 1.5;
            }
            if (move.hasType("Rock") && defender.hasType("Steel", "Water")) {
                basePower *= 1.5;
            }
            if (move.hasType("Water") &&
                defender.curHP() <= defender.maxHP() / 2) {
                basePower *= 1.5;
            }
            if (move.hasType("Fairy") && move.category === "Special") {
                basePower *= 1.5;
            }
            if (move.named("Doom Desire", "Light of Ruin", "Oblivion Wing", "Salt Cure")) {
                basePower *= 2;
            }
            else if (move.named("Ancient Power", "Bitter Blade", "Bitter Malice", "Cold Truth", "Diamond Storm", "Dynamax Cannon", "Eternabeam", "Flash Cannon", "Hydro Vortex", "Hyperspace Fury", "Hyperspace Hole", "Judgment", "Luster Purge", "Phantom Force", "Roar of Time", "Shadow Ball", "Shadow Claw", "Shadow Force", "Shadow Sneak", "Spacial Rend", "Tera Starstorm")) {
                basePower *= 1.5;
            }
            else if (move.named("Brine", "Dark Pulse", "Night Daze", "Radiant Claw")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Concert Venue": {
            var concertHype = field.concertHype;
            if (move.flags.sound) {
                basePower *= 1.5;
            }
            if (move.named("Acid", "Acid Spray", "Circle Throw", "Dragon Tail", "Drum Beating", "Fake Out", "First Impression", "Rollout")) {
                basePower *= 1.5;
            }
            if (concertHype <= 1 &&
                move.named("Rage", "Thrash", "Frustration", "Outrage", "Stomping Tantrum")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        }
        case "Deep Earth": {
            if (move.named("Crush Grip", "Wring Out")) {
                basePower = 120;
            }
            else if (move.named("Gyro Ball")) {
                basePower = 150;
            }
            else if (move.named("Hard Press")) {
                basePower = 100;
            }
            if (move.hasType("Ground") && !defender.hasType("Ground")) {
                basePower *= 1.5;
            }
            if (move.hasType("Rock", "Psychic")) {
                basePower *= 1.3;
            }
            var deepEarthPriority = move.named("Core Enforcer") ? -1 : move.priority;
            if (deepEarthPriority < 0) {
                basePower *= 1.3;
            }
            else if (deepEarthPriority > 0) {
                basePower *= 0.7;
            }
            if (move.named("Core Enforcer", "Crush Grip", "Land's Wrath", "Precipice Blades", "Tectonic Rage", "Magnet Bomb", "Smack Down", "Thousand Arrows", "Thousand Waves")) {
                basePower *= 2;
            }
            else if (move.named("Ancient Power", "Body Press", "Body Slam", "Dragon Rush", "Fling", "Grav Apple", "Heat Crash", "Heavy Slam", "Icicle Crash", "Steamroller", "Stomp", "Circle Throw", "Storm Throw", "Submission", "Vital Throw", "Crabhammer", "Hammer Arm", "Ice Hammer", "Low Kick", "Grass Knot", "Spacial Rend")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        }
        default:
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
    }
    if (basePower === 0) {
        return 0;
    }
    if (field.isFieldTransition && field.terrain && basePower > 0) {
        basePower *= 1.3;
        desc.moveBP = basePower;
        desc.isFieldTransition = true;
    }
    var bpMods = calculateBPModsSMSS(gen, attacker, defender, move, field, desc, basePower, hasAteAbilityTypeChange, turnOrder);
    basePower = (0, util_2.OF16)(Math.max(1, (0, util_2.pokeRound)((basePower * (0, util_2.chainMods)(bpMods, 41, 2097152)) / 4096)));
    return basePower;
}
function calculateBPModsSMSS(gen, attacker, defender, move, field, desc, basePower, hasAteAbilityTypeChange, turnOrder) {
    var _d;
    var bpMods = [];
    if (field.overlay === "Rainbow" && !field.hasTerrain("Rainbow") && move.hasType("Normal") && move.category === "Special")
        bpMods.push(5325);
    if (field.overlay === "Psychic" && !field.hasTerrain("Psychic")) {
        if ((0, util_2.isGrounded)(attacker, field) && move.hasType("Psychic"))
            bpMods.push(5325);
        if (move.named("Aura Sphere", "Focus Blast", "Hex", "Magical Leaf", "Mind Blown", "Moonblast", "Mystical Fire", "Secret Power") || move.name.startsWith("Hidden Power"))
            bpMods.push(6144);
    }
    if (field.hasTerrain("Water", "Underwater") && attacker.hasAbility("Propeller Tail") &&
        (((_d = gen.moves.get((0, util_1.toID)(move.originalName))) === null || _d === void 0 ? void 0 : _d.priority) || 0) > 0)
        bpMods.push(6144);
    if (field.overlay === "Misty" && !field.hasTerrain("Misty")) {
        if (move.hasType("Fairy"))
            bpMods.push(5325);
        if (move.hasType("Dragon"))
            bpMods.push(2048);
    }
    if (field.overlay === "Grassy" && !field.hasTerrain("Grassy")) {
        if ((0, util_2.isGrounded)(attacker, field) && move.hasType("Grass"))
            bpMods.push(5325);
        if (move.named("Bulldoze", "Earthquake", "Magnitude"))
            bpMods.push(2048);
    }
    if (field.overlay === "Electric" && !field.hasTerrain("Electric") &&
        !(field.terrain || "").startsWith("Short-Circuit") &&
        (0, util_2.isGrounded)(attacker, field) && move.hasType("Electric"))
        bpMods.push(5325);
    var resistedKnockOffDamage = !defender.item ||
        (defender.named("Giratina-Origin") && defender.hasItem("Griseous Orb")) ||
        (defender.name.includes("Arceus") && defender.item.includes("Plate")) ||
        (defender.name.includes("Genesect") && defender.item.includes("Drive")) ||
        (defender.named("Groudon", "Groudon-Primal") &&
            defender.hasItem("Red Orb")) ||
        (defender.named("Kyogre", "Kyogre-Primal") &&
            defender.hasItem("Blue Orb")) ||
        (defender.name.includes("Silvally") && defender.item.includes("Memory")) ||
        defender.item.includes(" Z") ||
        (defender.named("Zacian") && defender.hasItem("Rusted Sword")) ||
        (defender.named("Zamazenta") && defender.hasItem("Rusted Shield")) ||
        (defender.named("Venomicon-Epilogue") && defender.hasItem("Vile Vial"));
    if (!resistedKnockOffDamage && defender.item) {
        var item = gen.items.get((0, util_1.toID)(defender.item));
        resistedKnockOffDamage =
            !!item.megaEvolves && defender.name.includes(item.megaEvolves);
    }
    if ((move.named("Facade") && attacker.hasStatus("brn", "par", "psn", "tox")) ||
        (move.named("Brine") && (defender.curHP() <= defender.maxHP() / 2 || field.hasTerrain("Deux Finalis"))) ||
        (move.named("Barb Barrage") && (defender.hasStatus("psn", "tox") || field.hasTerrain("Corrosive", "Corrosive Mist", "Murkwater", "Wasteland"))) ||
        (move.named("Venoshock") &&
            (defender.hasStatus("psn", "tox") ||
                field.hasTerrain("Corrosive", "Corrosive Mist", "Murkwater", "Wasteland"))) ||
        (move.named("Lash Out") && (0, util_2.countBoosts)(gen, attacker.boosts) < 0)) {
        bpMods.push(8192);
        desc.moveBP = basePower * 2;
    }
    else if (move.named("Expanding Force") &&
        (0, util_2.isGrounded)(attacker, field) &&
        (field.hasTerrain("Psychic") || field.overlay === "Psychic")) {
        move.target = "allAdjacentFoes";
        bpMods.push(6144);
        desc.moveBP = basePower * 1.5;
    }
    else if ((move.named("Knock Off") && !resistedKnockOffDamage) ||
        (move.named("Misty Explosion") &&
            (0, util_2.isGrounded)(attacker, field) &&
            field.hasTerrain("Misty", "Corrosive Mist")) ||
        (move.named("Grav Apple") && field.isGravity)) {
        bpMods.push(6144);
        desc.moveBP = basePower * 1.5;
    }
    else if (move.named("Solar Beam", "Solar Blade") &&
        field.hasWeather("Rain", "Heavy Rain", "Sand", "Hail")) {
        bpMods.push(2048);
        desc.moveBP = basePower / 2;
        desc.weather = field.weather;
    }
    if (field.attackerSide.isHelpingHand ||
        (field.hasTerrain("Big Top") && attacker.hasItem("Synthetic Seed"))) {
        bpMods.push(6144);
        desc.isHelpingHand = true;
    }
    if ((attacker.hasAbility("Flare Boost") &&
        (attacker.hasStatus("brn") || field.hasTerrain("Burning", "Infernal")) &&
        move.category === "Special") ||
        (attacker.hasAbility("Toxic Boost") &&
            (attacker.hasStatus("psn", "tox") ||
                (field.hasTerrain("Corrosive", "Wasteland") && (0, util_2.isGrounded)(attacker, field)) ||
                field.hasTerrain("Corrosive Mist", "Murkwater")) &&
            move.category === "Physical") ||
        (attacker.hasAbility("Mega Launcher") && move.flags.pulse) ||
        (attacker.hasAbility("Strong Jaw") && move.flags.bite) ||
        (attacker.hasAbility("Steely Spirit") && move.hasType("Steel") && !field.hasTerrain("Fairy Tale"))) {
        bpMods.push(field.hasTerrain("Corrupted Cave") && attacker.hasAbility("Toxic Boost") ? 8192 : 6144);
        desc.attackerAbility = attacker.ability;
    }
    if (field.hasTerrain("Corrupted Cave") && attacker.hasAbility("Corrosion"))
        bpMods.push(6144);
    if (move.hasType("Steel") && field.hasTerrain("Fairy Tale") && attacker.hasAbility("Steely Spirit"))
        bpMods.push(8192);
    if (field.attackerSide.isSteelySpirit && move.hasType("Steel"))
        bpMods.push(field.hasTerrain("Fairy Tale") ? 8192 : 6144);
    if (attacker.hasAbility("Technician")) {
        if (field.hasTerrain("Factory", "Concert Venue") && basePower <= 80) {
            bpMods.push(6144);
            desc.attackerAbility = attacker.ability;
        }
        else if (basePower <= 60) {
            bpMods.push(6144);
            desc.attackerAbility = attacker.ability;
        }
    }
    var aura = "".concat(move.type, " Aura");
    var isAttackerAura = attacker.hasAbility(aura);
    var isDefenderAura = !field.hasTerrain("Deux Finalis") && defender.hasAbility(aura);
    var isUserAuraBreak = attacker.hasAbility("Aura Break") || (!field.hasTerrain("Deux Finalis") && defender.hasAbility("Aura Break"));
    var isFieldAuraBreak = field.isAuraBreak;
    var isFieldFairyAura = field.isFairyAura && move.type === "Fairy";
    var isFieldDarkAura = field.isDarkAura && move.type === "Dark";
    var auraActive = isAttackerAura || isDefenderAura || isFieldFairyAura || isFieldDarkAura;
    var auraBreak = isFieldAuraBreak || isUserAuraBreak;
    if (auraActive) {
        if (auraBreak) {
            bpMods.push(3072);
            desc.attackerAbility = attacker.ability;
            desc.defenderAbility = defender.ability;
        }
        else {
            bpMods.push(5448);
            if (isAttackerAura)
                desc.attackerAbility = attacker.ability;
            if (isDefenderAura)
                desc.defenderAbility = defender.ability;
        }
    }
    if ((attacker.hasAbility("Sheer Force") && move.secondaries && !move.isMax) ||
        (attacker.hasAbility("Sand Force") &&
            (field.hasWeather("Sand") || field.hasTerrain("Desert", "Ashen Beach")) &&
            move.hasType("Rock", "Ground", "Steel")) ||
        (attacker.hasAbility("Analytic") &&
            (turnOrder !== "first" || field.defenderSide.isSwitching === "out")) ||
        (attacker.hasAbility("Tough Claws") && move.flags.contact) ||
        (attacker.hasAbility("Punk Rock", "Jungle Beat") && move.flags.sound)) {
        bpMods.push(field.hasTerrain("Big Top") && attacker.hasAbility("Punk Rock", "Jungle Beat") && move.flags.sound || attacker.hasAbility("Punk Rock") && field.hasTerrain("Cave") ? 6144 : 5325);
        desc.attackerAbility = attacker.ability;
    }
    if (field.attackerSide.isBattery && move.category === "Special") {
        bpMods.push(field.hasTerrain("Electric") ? 6144 : 5325);
        desc.isBattery = true;
    }
    if (field.attackerSide.isPowerSpot) {
        bpMods.push(field.hasTerrain("Psychic", "Haunted", "Bewitched Woods", "Deux Finalis", "Holy", "Deep Earth") ? 6144 : 5325);
        desc.isPowerSpot = true;
    }
    if (attacker.hasAbility("Rivalry") &&
        ![attacker.gender, defender.gender].includes("N")) {
        if (attacker.gender === defender.gender) {
            bpMods.push(5120);
            desc.rivalry = "buffed";
        }
        else {
            bpMods.push(3072);
            desc.rivalry = "nerfed";
        }
        desc.attackerAbility = attacker.ability;
    }
    if (!move.isMax && hasAteAbilityTypeChange) {
        if (attacker.hasAbility("Galvanize")) {
            if (field.hasTerrain("Electric", "Factory")) {
                bpMods.push(6144);
            }
            else if (field.hasTerrain("Short-Circuit 0.5", "Short-Circuit 0.8", "Short-Circuit 1.2", "Short-Circuit 1.5", "Short-Circuit 2")) {
                bpMods.push(8192);
            }
            else {
                bpMods.push(4915);
            }
        }
        else if (attacker.hasAbility("Dragonize")) {
            bpMods.push(field.hasTerrain("Dragon's Den") ? 6144 : 4915);
        }
        else if (attacker.hasAbility("Pixilate")) {
            if (field.hasTerrain("Misty")) {
                bpMods.push(6144);
            }
            else {
                bpMods.push(4915);
            }
        }
        else if (attacker.hasAbility("Aerilate")) {
            if (field.hasTerrain("Mountain", "Snowy Mt", "Sky")) {
                bpMods.push(6144);
            }
            else {
                bpMods.push(4915);
            }
        }
        else if (attacker.hasAbility("Refrigerate")) {
            if (field.hasTerrain("Icy", "Snowy Mt", "Frozen Dimensional")) {
                bpMods.push(6144);
            }
            else {
                bpMods.push(4915);
            }
        }
    }
    if ((attacker.hasAbility("Reckless") && (move.recoil || move.hasCrashDamage)) ||
        (attacker.hasAbility("Iron Fist") && move.flags.punch)) {
        bpMods.push(4915);
        desc.attackerAbility = attacker.ability;
    }
    if (defender.hasAbility("Heatproof") && move.hasType("Fire")) {
        bpMods.push(2048);
        desc.defenderAbility = defender.ability;
    }
    else if (defender.hasAbility("Dry Skin") && move.hasType("Fire")) {
        bpMods.push(5120);
        desc.defenderAbility = defender.ability;
    }
    if (field.hasTerrain("Dimensional", "Frozen Dimensional", "Infernal", "Deux Finalis") && attacker.hasItem("Soul Dew") && attacker.named("Latios", "Latias", "Latios-Mega", "Latias-Mega") && move.hasType("Dark"))
        bpMods.push(6144);
    if (attacker.hasItem("".concat(move.type, " Gem"))) {
        bpMods.push(5325);
        desc.attackerItem = attacker.item;
    }
    else if ((attacker.hasItem("Adamant Orb") &&
        attacker.named("Dialga") &&
        move.hasType("Steel", "Dragon")) ||
        (attacker.hasItem("Lustrous Orb") &&
            attacker.named("Palkia") &&
            move.hasType("Water", "Dragon")) ||
        (attacker.hasItem("Griseous Orb") &&
            attacker.named("Giratina-Origin") &&
            move.hasType("Ghost", "Dragon")) ||
        (attacker.hasItem("Vile Vial") &&
            attacker.named("Venomicon-Epilogue") &&
            move.hasType("Poison", "Flying")) ||
        (attacker.hasItem("Soul Dew") &&
            attacker.named("Latios", "Latias", "Latios-Mega", "Latias-Mega") &&
            move.hasType("Psychic", "Dragon")) ||
        (attacker.item && move.hasType((0, items_1.getItemBoostType)(attacker.item)))) {
        bpMods.push(4915);
        desc.attackerItem = attacker.item;
    }
    else if ((attacker.hasItem("Muscle Band") && move.category === "Physical") ||
        (attacker.hasItem("Wise Glasses") && move.category === "Special")) {
        bpMods.push(4505);
        desc.attackerItem = attacker.item;
    }
    return bpMods;
}
function calculateAttackSMSS(gen, attacker, defender, move, field, desc, isCritical) {
    if (isCritical === void 0) {
        isCritical = false;
    }
    var attack;
    var attackSource = move.named("Foul Play") ? defender : attacker;
    if (move.named("Photon Geyser", "Light That Burns The Sky")) {
        move.category =
            attackSource.stats.atk > attackSource.stats.spa ? "Physical" : "Special";
    }
    var attackStat = move.named("Shell Side Arm") &&
        (0, util_2.getShellSideArmCategory)(attacker, defender) === "Physical"
        ? "atk"
        : move.named("Body Press")
            ? "def"
            : field.hasTerrain("Glitch") &&
                move.category === "Special" &&
                attackSource.stats.spa < attackSource.stats.spd
                ? "spd"
                : move.category === "Special"
                    ? "spa"
                    : "atk";
    desc.attackEVs = move.named("Foul Play")
        ? (0, util_2.getEVDescriptionText)(gen, defender, attackStat, defender.nature)
        : (0, util_2.getEVDescriptionText)(gen, attacker, attackStat, attacker.nature);
    if (attackSource.boosts[attackStat] === 0 ||
        (isCritical &&
            attackSource.boosts[attackStat] < 0)) {
        attack =
            attackSource.rawStats[attackStat];
    }
    else if (defender.hasAbility("Unaware")) {
        attack =
            attackSource.rawStats[attackStat];
        desc.defenderAbility = defender.ability;
    }
    else {
        attack = attackSource.stats[attackStat];
        desc.attackBoost =
            attackSource.boosts[attackStat];
    }
    if (attacker.hasAbility("Hustle") && move.category === "Physical") {
        attack = (0, util_2.pokeRound)(attack * (field.hasTerrain("Back Alley", "City") ? 1.75 : 1.5));
        desc.attackerAbility = attacker.ability;
    }
    if (field.hasTerrain("Glitch") && move.category === "Special")
        attack = glitchSpecial(gen, attackSource, isCritical, true, defender.hasAbility("Unaware"));
    var atMods = calculateAtModsSMSS(gen, attacker, defender, move, field, desc);
    attack = (0, util_2.OF16)(Math.max(1, (0, util_2.pokeRound)((attack * (0, util_2.chainMods)(atMods, 410, 131072)) / 4096)));
    return attack;
}
function calculateAtModsSMSS(gen, attacker, defender, move, field, desc) {
    var atMods = [];
    if ((attacker.hasAbility("Slow Start") && !field.hasTerrain("Deep Earth") &&
        attacker.abilityOn &&
        (move.category === "Physical" ||
            (move.category === "Special" && move.isZ))) ||
        (attacker.hasAbility("Defeatist") &&
            attacker.curHP() <= attacker.maxHP() / 2)) {
        atMods.push(2048);
        desc.attackerAbility = attacker.ability;
    }
    else if ((attacker.hasAbility("Solar Power") &&
        field.hasWeather("Sun", "Harsh Sunshine") &&
        move.category === "Special") ||
        (attacker.hasAbility("Flower Gift") &&
            ((attacker.named("Cherrim") && (field.hasWeather("Sun", "Harsh Sunshine") || field.hasTerrain("Bewitched Woods"))) || (field.terrain || "").startsWith("Flower Garden ")) &&
            move.category === "Physical") ||
        (attacker.hasAbility("Gorilla Tactics") &&
            move.category === "Physical" &&
            !attacker.isDynamaxed)) {
        atMods.push(6144);
        desc.attackerAbility = attacker.ability;
        desc.weather = field.weather;
    }
    else if (field.attackerSide.isFlowerGift &&
        (field.hasWeather("Sun", "Harsh Sunshine") || field.hasTerrain("Bewitched Woods") || (field.terrain || "").startsWith("Flower Garden ")) &&
        move.category === "Physical") {
        atMods.push(6144);
        desc.weather = field.weather;
        desc.isFlowerGiftAttacker = true;
    }
    else if ((attacker.hasAbility("Guts") &&
        attacker.status &&
        move.category === "Physical") ||
        (attacker.curHP() <= attacker.maxHP() / 3 &&
            ((attacker.hasAbility("Overgrow") && move.hasType("Grass")) ||
                (attacker.hasAbility("Blaze") && move.hasType("Fire")) ||
                (attacker.hasAbility("Torrent") && move.hasType("Water")) ||
                (attacker.hasAbility("Swarm") && move.hasType("Bug")))) ||
        (attacker.hasAbility("Overgrow") &&
            attacker.curHP() <= attacker.maxHP() * 0.66 &&
            field.hasTerrain("Flower Garden 2") &&
            move.hasType("Grass")) ||
        (attacker.hasAbility("Overgrow") &&
            attacker.curHP() <= attacker.maxHP() &&
            move.hasType("Grass") &&
            field.hasTerrain("Flower Garden 3", "Flower Garden 4", "Flower Garden 5")) ||
        (attacker.hasAbility("Swarm") &&
            field.hasTerrain("Forest") &&
            move.hasType("Bug")) ||
        (attacker.hasAbility("Overgrow") &&
            field.hasTerrain("Forest", "Grassy") &&
            move.hasType("Grass")) ||
        (attacker.hasAbility("Swarm") &&
            move.hasType("Bug") &&
            field.hasTerrain("Flower Garden 1", "Flower Garden 2", "Flower Garden 3", "Flower Garden 4", "Flower Garden 5")) ||
        (attacker.hasAbility("Blaze") &&
            field.hasTerrain("Burning", "Infernal") &&
            move.hasType("Fire")) ||
        (attacker.hasAbility("Torrent") &&
            (field.hasTerrain("Underwater") || field.hasTerrain("Water") && (0, util_2.isGrounded)(attacker, field)) &&
            move.hasType("Water")) ||
        (move.category === "Special" &&
            (attacker.abilityOn || field.hasTerrain("Electric")) &&
            attacker.hasAbility("Plus", "Minus")) ||
        (move.category === "Special" && field.hasTerrain("Short-Circuit 0.5", "Short-Circuit 0.8", "Short-Circuit 1.2", "Short-Circuit 1.5", "Short-Circuit 2") &&
            attacker.hasAbility("Plus", "Minus"))) {
        if (attacker.hasAbility("Overgrow") && field.hasTerrain("Flower Garden 3")) {
            atMods.push(6554);
            desc.attackerAbility = attacker.ability;
        }
        else if (attacker.hasAbility("Swarm") && field.hasTerrain("Flower Garden 3")) {
            atMods.push(7373);
            desc.attackerAbility = attacker.ability;
        }
        else if (attacker.hasAbility("Swarm", "Overgrow") &&
            field.hasTerrain("Flower Garden 4")) {
            atMods.push(7373);
            desc.attackerAbility = attacker.ability;
        }
        else if (attacker.hasAbility("Swarm", "Overgrow") &&
            field.hasTerrain("Flower Garden 5")) {
            atMods.push(8192);
            desc.attackerAbility = attacker.ability;
        }
        else {
            atMods.push(6144);
            desc.attackerAbility = attacker.ability;
        }
    }
    else if ((attacker.hasAbility("Flash Fire") &&
        attacker.abilityOn &&
        move.hasType("Fire")) ||
        (attacker.hasItem("Elemental Seed") &&
            field.hasTerrain("Dragon's Den") &&
            move.hasType("Fire"))) {
        atMods.push(6144);
        desc.attackerAbility = "Flash Fire";
    }
    if (attacker.hasAbility("Transistor") && move.hasType("Electric")) {
        atMods.push(field.hasTerrain("Electric") ? 6554 : 5325);
        desc.attackerAbility = attacker.ability;
    }
    if (attacker.hasAbility("Hadron Engine") && move.category === "Special" &&
        (field.hasTerrain("Electric") || field.overlay === "Electric")) {
        atMods.push(5461);
        desc.attackerAbility = attacker.ability;
    }
    if (attacker.hasAbility("Quark Drive") &&
        (field.hasTerrain("Electric", "Glitch") || field.overlay === "Electric" || attacker.hasItem("Booster Energy")) &&
        (0, util_2.getMostProficientStat)(attacker, gen) === (move.category === "Physical" ? "atk" : "spa")) {
        atMods.push(5325);
        desc.attackerAbility = attacker.ability;
    }
    if (attacker.hasItem("Elemental Seed") &&
        field.hasTerrain("Electric") &&
        move.hasType("Electric")) {
        atMods.push(8192);
        desc.attackerItem = attacker.item;
    }
    else if ((attacker.hasAbility("Dragon's Maw") && move.hasType("Dragon")) ||
        (attacker.hasAbility("Rocky Payload") && move.hasType("Rock")) ||
        (attacker.hasAbility("Sharpness") && move.flags.slicing)) {
        atMods.push((attacker.hasAbility("Rocky Payload") && field.hasTerrain("Rocky", "Superheated")) ||
            (attacker.hasAbility("Dragon's Maw") && field.hasTerrain("Dragon's Den")) ? 8192 : 6144);
        desc.attackerAbility = attacker.ability;
    }
    else if (attacker.hasAbility("Steelworker") && move.hasType("Steel")) {
        if (field.hasTerrain("Factory")) {
            atMods.push(8192);
            desc.attackerAbility = attacker.ability;
        }
        else {
            atMods.push(6144);
            desc.attackerAbility = attacker.ability;
        }
    }
    else if (attacker.hasAbility("Stakeout") && attacker.abilityOn) {
        atMods.push(8192);
        desc.attackerAbility = attacker.ability;
    }
    else if ((attacker.hasAbility("Water Bubble") && move.hasType("Water")) ||
        ((attacker.hasAbility("Huge Power") || attacker.hasAbility("Pure Power") && !field.hasTerrain("Psychic") && field.overlay !== "Psychic") &&
            move.category === "Physical") ||
        (attacker.hasAbility("Pure Power") &&
            move.category === "Special" &&
            (field.hasTerrain("Psychic") || field.overlay === "Psychic"))) {
        atMods.push(8192);
        desc.attackerAbility = attacker.ability;
    }
    if ((defender.hasAbility("Thick Fat") && move.hasType("Fire", "Ice")) ||
        (defender.hasAbility("Water Bubble") && move.hasType("Fire")) ||
        (defender.hasAbility("Purifying Salt") && move.hasType("Ghost"))) {
        atMods.push(2048);
        desc.defenderAbility = defender.ability;
    }
    if (!(field.hasTerrain("Glitch") && move.category === "Special")) {
        if ((attacker.hasItem("Thick Club") &&
            attacker.named("Cubone", "Marowak", "Marowak-Alola", "Marowak-Alola-Totem") &&
            move.category === "Physical") ||
            (attacker.hasItem("Deep Sea Tooth") &&
                attacker.named("Clamperl") &&
                move.category === "Special") ||
            (attacker.hasItem("Light Ball") &&
                attacker.name.includes("Pikachu") &&
                !move.isZ)) {
            atMods.push(8192);
            desc.attackerItem = attacker.item;
        }
        else if (!move.isZ &&
            !move.isMax &&
            ((attacker.hasItem("Choice Band") && move.category === "Physical") ||
                (attacker.hasItem("Choice Specs") && move.category === "Special"))) {
            atMods.push(6144);
            desc.attackerItem = attacker.item;
        }
    }
    return atMods;
}
function calculateDefenseSMSS(gen, attacker, defender, move, field, desc, isCritical) {
    if (isCritical === void 0) {
        isCritical = false;
    }
    var defense;
    var hitsPhysical = move.overrideDefensiveStat === "def" ||
        move.category === "Physical" ||
        (move.named("Shell Side Arm") &&
            (0, util_2.getShellSideArmCategory)(attacker, defender) === "Physical");
    var defenseStat = hitsPhysical
        ? "def"
        : !hitsPhysical &&
            field.hasTerrain("Glitch") &&
            defender.stats.spa > defender.stats.spd
            ? "spa"
            : "spd";
    desc.defenseEVs = (0, util_2.getEVDescriptionText)(gen, defender, defenseStat, defender.nature);
    if (defender.boosts[defenseStat] === 0 ||
        (isCritical &&
            defender.boosts[defenseStat] > 0) ||
        move.ignoreDefensive) {
        defense = defender.rawStats[defenseStat];
    }
    else if (attacker.hasAbility("Unaware")) {
        defense = defender.rawStats[defenseStat];
        desc.attackerAbility = attacker.ability;
    }
    else {
        defense = defender.stats[defenseStat];
        desc.defenseBoost =
            defender.boosts[defenseStat];
    }
    if (field.hasTerrain("Glitch") && !hitsPhysical)
        defense = glitchSpecial(gen, defender, isCritical, false, attacker.hasAbility("Unaware"));
    if (field.hasWeather("Sand") && defender.hasType("Rock") && !hitsPhysical) {
        defense = (0, util_2.pokeRound)((defense * 3) / 2);
        desc.weather = field.weather;
    }
    var dfMods = calculateDfModsSMSS(gen, attacker, defender, move, field, desc, isCritical, hitsPhysical);
    return (0, util_2.OF16)(Math.max(1, (0, util_2.pokeRound)((defense * (0, util_2.chainMods)(dfMods, 410, 131072)) / 4096)));
}
function calculateDfModsSMSS(gen, attacker, defender, move, field, desc, isCritical, hitsPhysical) {
    var _a, _b, _c;
    if (isCritical === void 0) {
        isCritical = false;
    }
    if (hitsPhysical === void 0) {
        hitsPhysical = false;
    }
    var dfMods = [];
    if (field.hasTerrain("Deux Finalis")) {
        if (!field.hasWeather("Rain", "Heavy Rain") && !attacker.hasAbility("Damp") && !defender.hasAbility("Damp") &&
            !attacker.hasAbility("Beads of Ruin", "Sword of Ruin") &&
            (defender.hasType("Dark", "Dragon", "Normal") || defender.hasAbility("Aura Break", "Dark Aura", "Fairy Aura", "Purifying Salt")))
            dfMods.push(5325);
        if (attacker.hasStatus("ptr") && ((hitsPhysical && defender.hasAbility("Vessel of Ruin")) || (!hitsPhysical && defender.hasAbility("Tablets of Ruin"))))
            dfMods.push(5325);
    }
    if (field.hasTerrain("Dimensional") && defender.hasType("Ghost"))
        dfMods.push(6144);
    if (field.hasTerrain("Dark Crystal", "Rainbow", "Crystal Fire", "Crystal Water", "Crystal Grass", "Crystal Psychic") && defender.hasAbility("Prism Armor")) {
        dfMods.push(5448);
        desc.defenderAbility = defender.ability;
    }
    if (defender.hasAbility("Quark Drive") &&
        (field.hasTerrain("Electric", "Glitch") || field.overlay === "Electric" || defender.hasItem("Booster Energy")) &&
        (0, util_2.getMostProficientStat)(defender, gen) === (hitsPhysical ? "def" : "spd")) {
        dfMods.push(5325);
        desc.defenderAbility = defender.ability;
    }
    if (field.hasTerrain("Frozen Dimensional")) {
        if (defender.hasType("Ice", "Ghost")) {
            dfMods.push(4915);
            desc.terrain = field.terrain;
        }
        if (defender.hasType("Fire")) {
            dfMods.push(3277);
            desc.terrain = field.terrain;
        }
    }
    if (field.hasTerrain("Glitch") && move.named("Explosion", "Self-Destruct")) {
        dfMods.push(2048);
    }
    if (field.hasTerrain("New World") && !(0, util_2.isGrounded)(defender, field)) {
        dfMods.push(3686);
    }
    if ((field.hasTerrain("Misty") &&
        defender.hasType("Fairy") &&
        !hitsPhysical) ||
        (field.hasTerrain("Desert") && defender.hasType("Ground")) ||
        ((field.hasTerrain("Icy") && hitsPhysical || field.hasTerrain("Snowy Mt")) &&
            defender.hasType("Ice") &&
            field.hasWeather("Hail"))) {
        dfMods.push(6144);
        desc.terrain = field.terrain;
    }
    if (field.hasTerrain("Dragon's Den") && defender.hasType("Dragon")) {
        dfMods.push(5325);
        desc.terrain = field.terrain;
    }
    if (field.hasTerrain("Dark Crystal") && defender.hasType("Dark", "Ghost")) {
        dfMods.push(6144);
        desc.terrain = field.terrain;
    }
    if (defender.hasAbility("Marvel Scale")) {
        if (defender.status && hitsPhysical) {
            dfMods.push(6144);
            desc.defenderAbility = defender.ability;
        }
        else if (field.hasTerrain("Misty", "Rainbow", "Fairy Tale", "Dragon's Den", "Starlight", "Deux Finalis") &&
            hitsPhysical) {
            dfMods.push(6144);
            desc.defenderAbility = defender.ability;
        }
    }
    else if ((defender.named("Cherrim") || (field.terrain || "").startsWith("Flower Garden ")) &&
        defender.hasAbility("Flower Gift") &&
        (field.hasWeather("Sun", "Harsh Sunshine") ||
            field.hasTerrain("Bewitched Woods", "Flower Garden 1", "Flower Garden 2", "Flower Garden 3", "Flower Garden 4", "Flower Garden 5")) &&
        !hitsPhysical) {
        dfMods.push(6144);
        desc.defenderAbility = defender.ability;
        desc.weather = field.weather;
    }
    else if (field.defenderSide.isFlowerGift &&
        (field.hasWeather("Sun", "Harsh Sunshine") || field.hasTerrain("Bewitched Woods") || (field.terrain || "").startsWith("Flower Garden ")) &&
        !hitsPhysical) {
        dfMods.push(6144);
        desc.weather = field.weather;
        desc.isFlowerGiftDefender = true;
    }
    else if (defender.hasAbility("Grass Pelt") &&
        field.hasTerrain("Grassy", "Forest") &&
        hitsPhysical) {
        dfMods.push(6144);
        desc.defenderAbility = defender.ability;
    }
    else if (defender.hasAbility("Fur Coat") && hitsPhysical) {
        dfMods.push(8192);
        desc.defenderAbility = defender.ability;
    }
    if (!(field.hasTerrain("Glitch") && !hitsPhysical)) {
        if ((defender.hasItem("Eviolite") &&
            ((_a = gen.species.get((0, util_1.toID)(defender.name))) === null || _a === void 0
                ? void 0
                : _a.nfe)) ||
            (defender.hasItem("Pikanium Z") &&
                ((_b = gen.species.get((0, util_1.toID)(defender.name))) === null || _b === void 0
                    ? void 0
                    : _b.nfe)) ||
            (defender.hasItem("Light Ball") &&
                ((_c = gen.species.get((0, util_1.toID)(defender.name))) === null || _c === void 0
                    ? void 0
                    : _c.nfe)) ||
            (!hitsPhysical && defender.hasItem("Assault Vest"))) {
            dfMods.push(6144);
            desc.defenderItem = defender.item;
        }
        else if ((defender.hasItem("Metal Powder") &&
            defender.named("Ditto") &&
            hitsPhysical) ||
            (defender.hasItem("Deep Sea Scale") &&
                defender.named("Clamperl") &&
                !hitsPhysical)) {
            dfMods.push(8192);
            desc.defenderItem = defender.item;
        }
    }
    return dfMods;
}
function calculateFinalModsSMSS(gen, attacker, defender, move, field, desc, isCritical, typeEffectiveness) {
    if (isCritical === void 0) {
        isCritical = false;
    }
    var finalMods = [];
    if (defender.hasType("Grass")) {
        if (field.hasTerrain("Flower Garden 3"))
            finalMods.push(3072);
        if (field.hasTerrain("Flower Garden 4"))
            finalMods.push(2703);
        if (field.hasTerrain("Flower Garden 5"))
            finalMods.push(2048);
    }
    if (field.hasTerrain("Misty", "Rainbow") && move.hasType("Poison") &&
        (defender.hasAbility("Pastel Veil") || field.defenderSide.isPastelVeil))
        finalMods.push(2048);
    if ((attacker.hasAbility("Queenly Majesty") &&
        field.hasTerrain("Chess Board", "Fairy Tale")) ||
        (field.hasTerrain("Starlight", "New World") &&
            (attacker.hasAbility("Victory Star") || field.attackerSide.isVictoryStar))) {
        finalMods.push(6144);
        desc.attackerAbility = attacker.ability;
    }
    if (field.hasTerrain("Chess Board")) {
        if (attacker.chessPiece === "Queen" && !attacker.hasAbility("Queenly Majesty"))
            finalMods.push(6144);
        if (attacker.chessPiece === "Knight") {
            if (defender.chessPiece === "Queen")
                finalMods.push(12288);
            if (field.gameType !== "Singles" && ["allAdjacent", "allAdjacentFoes"].includes(move.target))
                finalMods.push(5120);
        }
        if (attacker.hasAbility("Illusion") && attacker.abilityOn || attacker.hasAbility("Gorilla Tactics", "Reckless"))
            finalMods.push(4915);
        if (attacker.hasAbility("Competitive"))
            finalMods.push(Math.floor(4096 * (1 + Math.min(1, (1 - attacker.curHP() / attacker.maxHP()) / 0.8))));
        if (move.named("Ancient Power", "Barrage", "Psychic", "Secret Power", "Strength", "Continental Crush", "Shattered Psyche")) {
            var resistant = defender.hasAbility("Adaptability", "Synchronize", "Anticipation", "Telepathy");
            if (resistant && !defender.isConfused)
                finalMods.push(2048);
            else if (!resistant && (defender.isConfused || defender.hasAbility("Defeatist", "Oblivious", "Simple", "Unaware", "Klutz")))
                finalMods.push(8192);
        }
    }
    if (field.defenderSide.isReflect &&
        move.category === "Physical" &&
        !isCritical &&
        !field.defenderSide.isAuroraVeil) {
        finalMods.push(field.gameType !== "Singles" ? 2732 : 2048);
        desc.isReflect = true;
    }
    else if (field.defenderSide.isLightScreen &&
        move.category === "Special" &&
        !isCritical &&
        !field.defenderSide.isAuroraVeil) {
        finalMods.push(field.gameType !== "Singles" ? 2732 : 2048);
        desc.isLightScreen = true;
    }
    if (field.defenderSide.isAuroraVeil && !isCritical) {
        finalMods.push(field.gameType !== "Singles" ? 2732 : 2048);
        desc.isAuroraVeil = true;
    }
    if (attacker.hasAbility("Neuroforce") && typeEffectiveness > 1) {
        finalMods.push(5120);
        desc.attackerAbility = attacker.ability;
    }
    else if (attacker.hasAbility("Sniper") && isCritical) {
        finalMods.push(6144);
        desc.attackerAbility = attacker.ability;
    }
    else if (attacker.hasAbility("Tinted Lens") && typeEffectiveness < 1) {
        finalMods.push(8192);
        desc.attackerAbility = attacker.ability;
    }
    if (defender.isDynamaxed &&
        move.named("Dynamax Cannon", "Behemoth Blade", "Behemoth Bash")) {
        finalMods.push(8192);
    }
    if (defender.hasAbility("Multiscale") &&
        defender.curHP() === defender.maxHP() &&
        !field.defenderSide.isSR &&
        (!field.defenderSide.spikes || defender.hasType("Flying")) &&
        !attacker.hasAbility("Parental Bond (Child)")) {
        finalMods.push(2048);
        desc.defenderAbility = defender.ability;
    }
    if (defender.hasAbility("Fluffy") &&
        move.flags.contact &&
        !attacker.hasAbility("Long Reach")) {
        finalMods.push(2048);
        desc.defenderAbility = defender.ability;
    }
    else if ((defender.hasAbility("Punk Rock") && move.flags.sound) ||
        (defender.hasAbility("Ice Scales") && move.category === "Special")) {
        finalMods.push(2048);
        desc.defenderAbility = defender.ability;
    }
    if (attacker.hasAbility("Fire Mane") && move.hasType("Fire")) {
        finalMods.push(field.hasTerrain("Superheated", "Burning") ? 8192 : 6144);
        desc.attackerAbility = attacker.ability;
    }
    if (defender.hasAbility("Solid Rock", "Filter") && typeEffectiveness > 1) {
        finalMods.push(3072);
        desc.defenderAbility = defender.ability;
    }
    if (field.hasTerrain("Mountain", "Snowy Mt", "Sky", "Superheated") &&
        attacker.hasAbility("Long Reach")) {
        finalMods.push(6144);
        desc.defenderAbility = defender.ability;
    }
    if (defender.hasAbility("Prism Armor") && typeEffectiveness > 1) {
        finalMods.push(3072);
        desc.defenderAbility = defender.ability;
    }
    if (defender.hasAbility("Shadow Shield")) {
        if (field.hasTerrain("Dimensional")) {
            finalMods.push(2048);
        }
        else if (field.hasTerrain("New World")) {
            finalMods.push(3072);
            if (defender.curHP() === defender.maxHP() && !field.defenderSide.isSR &&
                (!field.defenderSide.spikes || !(0, util_2.isGrounded)(defender, field)) &&
                !attacker.hasAbility("Parental Bond (Child)"))
                finalMods.push(2048);
            desc.defenderAbility = defender.ability;
        }
        else if (field.hasTerrain("Dark Crystal")) {
            if (defender.curHP() === defender.maxHP() && !field.defenderSide.isSR &&
                (!field.defenderSide.spikes || defender.hasType("Flying")) && !attacker.hasAbility("Parental Bond (Child)"))
                finalMods.push(2048);
            if (typeEffectiveness > 1)
                finalMods.push(3072);
            desc.defenderAbility = defender.ability;
        }
        else if (field.hasTerrain("Starlight")) {
            finalMods.push(3072);
            if (defender.curHP() === defender.maxHP() && !field.defenderSide.isSR &&
                (!field.defenderSide.spikes || defender.hasType("Flying")) &&
                !attacker.hasAbility("Parental Bond (Child)"))
                finalMods.push(2048);
            desc.defenderAbility = defender.ability;
        }
        else if (defender.curHP() === defender.maxHP() &&
            !field.defenderSide.isSR &&
            (!field.defenderSide.spikes || defender.hasType("Flying")) &&
            !attacker.hasAbility("Parental Bond (Child)")) {
            finalMods.push(2048);
            desc.defenderAbility = defender.ability;
        }
    }
    if (field.defenderSide.shelterType === move.type) {
        finalMods.push(2048);
        desc.isShelter = true;
    }
    if (field.defenderSide.isFriendGuard) {
        finalMods.push(3072);
        desc.isFriendGuard = true;
    }
    if ((defender.hasAbility("Flower Veil") || (field.defenderSide.isFlowerVeil && defender.hasType("Grass"))) &&
        field.hasTerrain("Flower Garden 3", "Flower Garden 4", "Flower Garden 5")) {
        finalMods.push(2048);
        desc.defenderAbility = defender.ability;
        desc.terrain = field.terrain;
    }
    if (defender.hasAbility("Fluffy") && move.hasType("Fire")) {
        finalMods.push(8192);
        desc.defenderAbility = defender.ability;
    }
    if (attacker.hasItem("Expert Belt") && typeEffectiveness > 1 && !move.isZ) {
        finalMods.push(4915);
        desc.attackerItem = attacker.item;
    }
    else if (attacker.hasItem("Life Orb")) {
        finalMods.push(5324);
        desc.attackerItem = attacker.item;
    }
    else if (attacker.hasItem("Metronome") &&
        move.timesUsedWithMetronome >= 1) {
        var timesUsedWithMetronome = Math.floor(move.timesUsedWithMetronome);
        if (timesUsedWithMetronome <= 4) {
            finalMods.push(4096 + timesUsedWithMetronome * 819);
        }
        else {
            finalMods.push(8192);
        }
        desc.attackerItem = attacker.item;
    }
    if (field.hasTerrain("Concert Venue") && field.concertHype === 3 && !attacker.hasItem("Metronome") && move.timesUsedWithMetronome >= 1) {
        finalMods.push(move.timesUsedWithMetronome >= 5 ? 8192 : 4096 + Math.floor(move.timesUsedWithMetronome) * 819);
    }
    if (move.hasType((0, items_1.getBerryResistType)(defender.item)) &&
        (typeEffectiveness > 1 || move.hasType("Normal")) &&
        !attacker.hasAbility("Unnerve", "As One (Glastrier)", "As One (Spectrier)")) {
        if (defender.hasAbility("Ripen")) {
            finalMods.push(1024);
        }
        else {
            finalMods.push(2048);
        }
        desc.defenderItem = defender.item;
    }
    if (attacker.hasAbility("Corrosion") &&
        field.hasTerrain("Corrosive", "Corrosive Mist")) {
        finalMods.push(6144);
        desc.attackerAbility = attacker.ability;
    }
    return finalMods;
}
function hasTerrainSeed(pokemon) {
    return (pokemon.hasItem("Electric Seed") ||
        pokemon.hasItem("Misty Seed") ||
        pokemon.hasItem("Grassy Seed") ||
        pokemon.hasItem("Psychic Seed"));
}
function glitchSpecial(gen, pokemon, critical, offense, unaware) {
    var value = function (stat) {
        var _d;
        var n = unaware || critical && (offense ? pokemon.boosts[stat] < 0 : pokemon.boosts[stat] > 0) ? pokemon.rawStats[stat] : pokemon.stats[stat];
        if (stat === 'spa') {
            if (pokemon.hasItem('Choice Specs'))
                n = (0, util_2.pokeRound)(n * 1.5);
            if (pokemon.hasItem('Deep Sea Tooth') && pokemon.named('Clamperl') || pokemon.hasItem('Light Ball') && pokemon.name.includes('Pikachu'))
                n *= 2;
        }
        else {
            if (pokemon.hasItem('Assault Vest') || pokemon.hasItem('Eviolite') && ((_d = gen.species.get((0, util_1.toID)(pokemon.name))) === null || _d === void 0 ? void 0 : _d.nfe))
                n = (0, util_2.pokeRound)(n * 1.5);
            if (pokemon.hasItem('Deep Sea Scale') && pokemon.named('Clamperl'))
                n *= 2;
        }
        return n;
    };
    return Math.max(value('spa'), value('spd'));
}
//# sourceMappingURL=gen78.js.map