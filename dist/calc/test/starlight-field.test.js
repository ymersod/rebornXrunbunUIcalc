"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
var hit = function (name, field, defender) {
    if (field === void 0) { field = new index_1.Field({ terrain: 'Starlight' }); }
    if (defender === void 0) { defender = p(); }
    return (0, index_1.calculate)(gen, p(), defender, new index_1.Move(gen, name), field);
};
describe('Starlight v14', function () {
    test('Nature Power really becomes Moonblast', function () { return expect(hit('Nature Power').damage).toEqual(hit('Moonblast').damage); });
    test('Strong Winds retains field boosts; rain suppresses them', function () {
        expect(hit('Swift', new index_1.Field({ terrain: 'Starlight', weather: 'Strong Winds' })).damage).toEqual(hit('Swift').damage);
        expect(hit('Swift').range()[0]).toBeGreaterThan(hit('Swift', new index_1.Field({ terrain: 'Starlight', weather: 'Rain' })).range()[1]);
    });
    test('Solar Beam preserves Grass type and adds Fairy effectiveness', function () {
        expect(hit('Solar Beam').move.type).toBe('Grass');
        expect(hit('Solar Beam', new index_1.Field({ terrain: 'Starlight', weather: 'Sun' }), new index_1.Pokemon(gen, 'Mew', { overrides: { types: ['Dragon'] } })).range()[0]).toBeGreaterThan(0);
    });
    test('Mirror Armor protects its bearer and allies from priority', function () {
        expect(hit('Quick Attack', new index_1.Field({ terrain: 'Starlight' }), new index_1.Pokemon(gen, 'Mew', { ability: 'Mirror Armor' })).damage).toBe(0);
        expect(hit('Quick Attack', new index_1.Field({ terrain: 'Starlight', defenderSide: { isMirrorArmor: true } })).damage).toBe(0);
    });
    test('Shadow Shield retains extra reduction below full HP even for neutral damage', function () {
        var shield = new index_1.Pokemon(gen, 'Mew', { ability: 'Shadow Shield', curHP: 100 });
        var plain = new index_1.Pokemon(gen, 'Mew', { curHP: 100 });
        expect(hit('Tackle', undefined, shield).range()[1]).toBeLessThan(hit('Tackle', undefined, plain).range()[0]);
    });
    test('allied Victory Star survives cloning and boosts damage', function () {
        var f = new index_1.Field({ terrain: 'Starlight', attackerSide: { isVictoryStar: true } });
        expect(f.clone().attackerSide.isVictoryStar).toBe(true);
        expect(hit('Tackle', f).range()[0]).toBeGreaterThan(hit('Tackle').range()[1]);
    });
    test('Terrain Pulse becomes Dark', function () { return expect(hit('Terrain Pulse').move.type).toBe('Dark'); });
    test('Doom Desire secondary Fire only changes effectiveness', function () {
        expect(hit('Doom Desire', undefined, new index_1.Pokemon(gen, 'Mew', { ability: 'Flash Fire' })).damage).toEqual(hit('Doom Desire').damage);
        expect(hit('Doom Desire', new index_1.Field({ terrain: 'Starlight', weather: 'Heavy Rain' })).range()[0]).toBeGreaterThan(0);
    });
    test('named and type bonuses stack and weather removes both', function () {
        expect(hit('Moonblast').rawDesc.moveBP).toBe(95 * 1.5 * 1.3);
        expect(hit('Moonblast', new index_1.Field({ terrain: 'Starlight', weather: 'Rain' })).rawDesc.moveBP).toBe(95);
        expect(hit('Doom Desire').rawDesc.moveBP).toBe(560);
        expect(hit('Meteor Beam').rawDesc.moveBP).toBe(240);
    });
    test('Shadow Shield full HP reduction stacks with field reduction', function () {
        var full = hit('Tackle', undefined, new index_1.Pokemon(gen, 'Mew', { ability: 'Shadow Shield' }));
        var hurt = hit('Tackle', undefined, new index_1.Pokemon(gen, 'Mew', { ability: 'Shadow Shield', curHP: 100 }));
        expect(full.range()[1]).toBeLessThan(hurt.range()[0]);
    });
});
//# sourceMappingURL=starlight-field.test.js.map