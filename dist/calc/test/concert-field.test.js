"use strict";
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
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
var hit = function (hype, name) {
    if (name === void 0) { name = 'Tackle'; }
    return (0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, name), new index_1.Field({ terrain: 'Concert Venue', concertHype: hype }));
};
test('Fever Pitch uses selected volume and forces Concert extremes', function () {
    var e_1, _a;
    var move = new index_1.Move(gen, 'Fever Pitch');
    expect(move.type).toBe('Fire');
    expect(move.flags.sound).toBeTruthy();
    expect(move.target).toBe('allAdjacent');
    try {
        for (var _b = __values([[5, 40], [6, 50], [7, 65], [8, 70], [9, 85], [10, 100], [11, 130]]), _c = _b.next(); !_c.done; _c = _b.next()) {
            var _d = __read(_c.value, 2), volume = _d[0], bp = _d[1];
            var field = new index_1.Field({ terrain: 'Concert Venue', concertHype: 1, feverPitchVolume: volume });
            expect(field.clone().feverPitchVolume).toBe(volume);
            expect((0, index_1.calculate)(gen, p(), p(), move, field).rawDesc.moveBP).toBe(bp * 1.5);
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (_c && !_c.done && (_a = _b["return"])) _a.call(_b);
        }
        finally { if (e_1) throw e_1.error; }
    }
    expect(hit(0, 'Fever Pitch').rawDesc.moveBP).toBe(60);
    expect(hit(3, 'Fever Pitch').rawDesc.moveBP).toBe(195);
});
test('Hyped concerts suppress Comatose and optionally apply pending wake damage once', function () {
    var defender = new index_1.Pokemon(gen, 'Mew', { ability: 'Comatose' });
    var field = new index_1.Field({ terrain: 'Concert Venue', concertHype: 2, defenderSide: { isConcertWakeUp: true } });
    var result = (0, index_1.calculate)(gen, p(), defender, new index_1.Move(gen, 'Tackle'), field);
    expect(result.defender.ability).toBe('');
    expect(result.defender.curHP()).toBe(defender.maxHP() - Math.floor(defender.maxHP() / 4));
    expect(result.field.defenderSide.isConcertWakeUp).toBe(false);
    var repeated = (0, index_1.calculate)(gen, p(), result.defender, new index_1.Move(gen, 'Tackle'), result.field);
    expect(repeated.defender.curHP()).toBe(result.defender.curHP());
    expect(defender.curHP()).toBe(defender.maxHP());
    expect((0, index_1.calculate)(gen, p(), defender, new index_1.Move(gen, 'Tackle'), new index_1.Field({ terrain: 'Concert Venue', concertHype: 1 })).defender.ability).toBe('Comatose');
});
test('Wake damage can faint a sleeper before the selected attack', function () {
    var sleeper = new index_1.Pokemon(gen, 'Mew', { status: 'slp', curHP: 10 });
    var result = (0, index_1.calculate)(gen, sleeper, p(), new index_1.Move(gen, 'Tackle'), new index_1.Field({ terrain: 'Concert Venue', concertHype: 2, attackerSide: { isConcertWakeUp: true } }));
    expect(result.attacker.curHP()).toBe(0);
    expect(result.range()).toEqual([0, 0]);
});
test('Concert hype selects exact extreme rolls and variable power', function () {
    expect(hit(0).range()[0]).toBe(hit(0).range()[1]);
    expect(hit(3).range()[0]).toBe(hit(3).range()[1]);
    expect(hit(3).range()[1]).toBeGreaterThan(hit(0).range()[1]);
    expect(hit(3, 'Eruption').range()[1]).toBeGreaterThan(hit(0, 'Eruption').range()[1] * 20);
    expect(new index_1.Field({ concertHype: 3 }).clone().concertHype).toBe(3);
});
test('Concert Nature Power and seed are effective', function () {
    expect(hit(1, 'Nature Power').damage).toEqual(hit(1, 'Hyper Voice').damage);
    var r = (0, index_1.calculate)(gen, new index_1.Pokemon(gen, 'Mew', { item: 'Synthetic Seed' }), p(), new index_1.Move(gen, 'Psychic'), new index_1.Field({ terrain: 'Concert Venue' }));
    expect(r.attacker.boosts.spa).toBe(1);
    expect(r.field.attackerSide.isHelpingHand).toBe(true);
});
test('Fever Pitch wakes its user and is blocked by Soundproof', function () {
    var sleeper = new index_1.Pokemon(gen, 'Mew', { status: 'slp' });
    var move = new index_1.Move(gen, 'Fever Pitch');
    var awake = (0, index_1.calculate)(gen, sleeper, p(), move, new index_1.Field());
    expect(awake.attacker.status).toBe('');
    expect(awake.range()[0]).toBeGreaterThan(0);
    expect((0, index_1.calculate)(gen, sleeper, new index_1.Pokemon(gen, 'Mew', { ability: 'Soundproof' }), move, new index_1.Field()).range()).toEqual([0, 0]);
    expect(sleeper.status).toBe('slp');
});
test('Super Hype repeat damage starts unboosted and caps at the Metronome maximum', function () {
    var attack = function (uses, hype, item) {
        if (hype === void 0) { hype = 3; }
        if (item === void 0) { item = ''; }
        return (0, index_1.calculate)(gen, new index_1.Pokemon(gen, 'Mew', { item: item }), p(), new index_1.Move(gen, 'Tackle', { timesUsedWithMetronome: uses }), new index_1.Field({ terrain: 'Concert Venue', concertHype: hype }));
    };
    for (var uses = 1; uses <= 5; uses++) {
        expect(attack(uses).range()[0]).toBeGreaterThan(attack(uses - 1).range()[0]);
        expect(attack(uses).damage).toEqual(attack(uses, 3, 'Metronome').damage);
    }
    expect(attack(5).damage).toEqual(attack(50).damage);
    expect(attack(0, 1).damage).toEqual(attack(5, 1).damage);
});
//# sourceMappingURL=concert-field.test.js.map