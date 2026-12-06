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
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var hit = function (name, options, attacker, defender) {
    if (options === void 0) { options = {}; }
    if (attacker === void 0) { attacker = new index_1.Pokemon(gen, 'Mew'); }
    if (defender === void 0) { defender = new index_1.Pokemon(gen, 'Mew'); }
    return (0, index_1.calculate)(gen, attacker, defender, new index_1.Move(gen, name), new index_1.Field(__assign({ terrain: 'Short-Circuit 0.5' }, options)));
};
describe('v14 Short-Circuit', function () {
    test('overlay locks maximum roll without stacking overlay bonus', function () {
        expect(hit('Thunderbolt').rawDesc.moveBP).toBe(45);
        expect(hit('Thunderbolt', { overlay: 'Electric' }).damage).toEqual(hit('Thunderbolt', { terrain: 'Short-Circuit 2' }).damage);
    });
    test('Steel Beam gains Electric typing and full HP recoil', function () {
        expect(hit('Steel Beam').rawDesc.moveBP).toBeCloseTo(233.38);
        expect(hit('Steel Beam').recoil().recoil).toBe(100);
        expect(hit('Steel Beam', {}, undefined, new index_1.Pokemon(gen, 'Sandshrew')).damage).toBe(0);
    });
    test('current named bonuses and Nature Power', function () {
        expect(hit('Lumina Crash').rawDesc.moveBP).toBe(120);
        expect(hit('Phantom Force').rawDesc.moveBP).toBe(117);
        expect(hit('Nature Power').damage).toEqual(hit('Discharge').damage);
    });
    test('Download increases both offensive stats', function () {
        var r = hit('Psychic', {}, new index_1.Pokemon(gen, 'Mew', { ability: 'Download' }));
        expect(r.attacker.boosts.atk).toBe(1);
        expect(r.attacker.boosts.spa).toBe(1);
    });
});
//# sourceMappingURL=short-circuit-field.test.js.map