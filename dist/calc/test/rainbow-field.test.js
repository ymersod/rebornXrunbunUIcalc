"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var desc_1 = require("../desc");
var gen = index_1.Generations.get(9);
var p = function (ability) {
    if (ability === void 0) { ability = ''; }
    return new index_1.Pokemon(gen, 'Mew', { ability: ability });
};
var hit = function (name, field, defender) {
    if (field === void 0) { field = new index_1.Field({ terrain: 'Rainbow' }); }
    if (defender === void 0) { defender = p(); }
    return (0, index_1.calculate)(gen, p(), defender, new index_1.Move(gen, name), field);
};
describe('Rainbow Field v14', function () {
    test('Weather Ball doubles without weather and receives both rainbow bonuses', function () { return expect(hit('Weather Ball').rawDesc.moveBP).toBe(225); });
    test('Nature Power and Terrain Pulse have different types', function () {
        expect(hit('Nature Power').damage).toEqual(hit('Aurora Beam').damage);
        expect(hit('Terrain Pulse').move.type).toBe('Dragon');
    });
    test('selected random type only changes effectiveness', function () {
        var field = new index_1.Field({ terrain: 'Rainbow', rainbowType: 'Electric' });
        expect(field.clone().rainbowType).toBe('Electric');
        expect(hit('Hyper Voice', field, p('Volt Absorb')).damage).toEqual(hit('Hyper Voice', field).damage);
        expect(hit('Hyper Voice', field).move.type).toBe('Normal');
    });
    test('overlay uses weaker bonus without full-field named move bonus', function () {
        expect(hit('Weather Ball', new index_1.Field({ overlay: 'Rainbow' })).range()[1]).toBeLessThan(hit('Weather Ball').range()[0]);
    });
    test('sleep recovery stacks with Leftovers and disables Bad Dreams', function () {
        var defender = new index_1.Pokemon(gen, 'Mew', { status: 'slp', item: 'Leftovers' });
        expect((0, desc_1.getEndOfTurn)(gen, p('Bad Dreams'), defender, new index_1.Move(gen, 'Tackle'), new index_1.Field({ terrain: 'Rainbow' })).damage).toBe(42);
    });
    test('Rainbow overlay gives Dragon typing and other overlays take precedence over Rainbow', function () {
        var overlay = new index_1.Field({ terrain: 'Fairy Tale', overlay: 'Rainbow' });
        var result = (0, index_1.calculate)(gen, p('Mimicry'), p(), new index_1.Move(gen, 'Terrain Pulse'), overlay);
        expect(result.attacker.types).toEqual(['Dragon']);
        expect(result.move.type).toBe('Dragon');
        expect(overlay.clone().overlay).toBe('Rainbow');
        var electric = new index_1.Field({ terrain: 'Rainbow', overlay: 'Electric' });
        var overridden = (0, index_1.calculate)(gen, p('Mimicry'), p(), new index_1.Move(gen, 'Terrain Pulse'), electric);
        expect(overridden.attacker.types).toEqual(['Electric']);
        expect(overridden.move.type).toBe('Electric');
    });
});
//# sourceMappingURL=rainbow-field.test.js.map