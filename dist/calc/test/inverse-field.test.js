"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var f = function () { return new index_1.Field({ terrain: 'Inverse' }); };
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
describe('Inverse Field', function () {
    test('type immunity becomes weakness but ability immunity remains', function () {
        expect((0, index_1.calculate)(gen, p(), new index_1.Pokemon(gen, 'Gengar', { ability: 'Cursed Body' }), new index_1.Move(gen, 'Tackle'), f()).range()[0]).toBeGreaterThan(0);
        expect((0, index_1.calculate)(gen, p(), new index_1.Pokemon(gen, 'Mew', { ability: 'Flash Fire' }), new index_1.Move(gen, 'Flamethrower'), f()).range()).toEqual([0, 0]);
    });
    test('Stealth Rock inverts both type factors before rounding', function () {
        var field = f();
        field.defenderSide.isSR = true;
        var d = new index_1.Pokemon(gen, 'Charizard');
        expect((0, desc_1.getHazards)(gen, d, field.defenderSide, field).damage).toBe(Math.floor(d.maxHP() / 32));
        var resistant = new index_1.Pokemon(gen, 'Excadrill');
        expect((0, desc_1.getHazards)(gen, resistant, field.defenderSide, field).damage).toBe(Math.floor(resistant.maxHP() / 2));
    });
    test('Magical Seed changes type and ability without giving stat boosts', function () {
        var r = (0, index_1.calculate)(gen, new index_1.Pokemon(gen, 'Mew', { item: 'Magical Seed' }), p(), new index_1.Move(gen, 'Psychic'), f());
        expect(r.attacker.types).toEqual(['Normal']);
        expect(r.attacker.ability).toBe('Normalize');
        expect(r.attacker.boosts.spa).toBe(0);
    });
    test('Nature Power is non-damaging', function () { return expect((0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, 'Nature Power'), f()).range()).toEqual([0, 0]); });
});
//# sourceMappingURL=inverse-field.test.js.map