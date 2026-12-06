"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function (options) {
    if (options === void 0) { options = {}; }
    return new index_1.Pokemon(gen, 'Mew', options);
};
var hit = function (name, attacker, defender) {
    if (attacker === void 0) { attacker = p(); }
    if (defender === void 0) { defender = p(); }
    return (0, index_1.calculate)(gen, attacker, defender, new index_1.Move(gen, name), new index_1.Field({ terrain: 'Glitch' }));
};
describe('v14 Glitch', function () {
    test('Fairy becomes Normal, Steel stays physical Steel and Dark stays special Dark', function () {
        expect(hit('Moonblast').move.type).toBe('Normal');
        expect(hit('Flash Cannon').move.type).toBe('Steel');
        expect(hit('Flash Cannon').move.category).toBe('Physical');
        expect(hit('Knock Off').move.type).toBe('Dark');
        expect(hit('Knock Off').move.category).toBe('Special');
    });
    test('Dragon is neutral even against Fairy; Psychic is immune to Ghost', function () {
        expect(hit('Dragon Pulse', p(), p({ overrides: { types: ['Fairy'] } })).damage).toEqual(hit('Dragon Pulse', p(), p({ overrides: { types: ['Normal'] } })).damage);
        expect(hit('Shadow Ball').damage).toBe(0);
    });
    test('items participate before special stat unification in both directions', function () {
        expect(hit('Surf', p({ item: 'Assault Vest' })).damage).toEqual(hit('Surf', p({ item: 'Choice Specs' })).damage);
        expect(hit('Surf', p(), p({ item: 'Choice Specs' })).damage).toEqual(hit('Surf', p(), p({ item: 'Assault Vest' })).damage);
        expect(hit('Surf', p({ item: 'Eviolite' })).damage).toEqual(hit('Surf').damage);
    });
    test('seed and abilities become typeless; Download boosts both stats', function () {
        expect(hit('Surf', p({ item: 'Synthetic Seed' })).attacker.types).toEqual(['???']);
        expect(hit('Surf', p({ ability: 'RKS System' })).attacker.types).toEqual(['???']);
        var r = hit('Surf', p({ ability: 'Download' }));
        expect(r.attacker.boosts.atk).toBe(1);
        expect(r.attacker.boosts.spa).toBe(1);
    });
});
//# sourceMappingURL=glitch-field.test.js.map