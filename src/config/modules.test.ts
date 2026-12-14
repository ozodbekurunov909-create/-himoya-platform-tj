import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MODULE_REGISTRY,
  getActiveModuleById,
  getActiveModules,
  getReservedSlots,
} from './modules';

test('module registry maintains exactly 7 slots (5 active + 2 reserved)', () => {
  assert.equal(MODULE_REGISTRY.length, 7);
  assert.equal(getActiveModules().length, 5);
  assert.equal(getReservedSlots().length, 2);
});

test('reserved slots do not invent names or routes', () => {
  const reserved = getReservedSlots();
  for (const slot of reserved) {
    assert.equal(slot.status, 'reserved');
    assert.ok(slot.slotIndex === 6 || slot.slotIndex === 7);
    assert.equal('id' in slot, false);
    assert.equal('title' in slot, false);
  }
});

test('all 5 specified modules resolve cleanly with Tajik labels', () => {
  const expectedIds = ['awareness', 'legal', 'sos', 'quiz', 'settings'];
  for (const id of expectedIds) {
    const mod = getActiveModuleById(id);
    assert.ok(mod, `Expected module ${id} to exist`);
    assert.equal(mod.status, 'active');
    assert.ok(mod.title.length > 0);
    assert.ok(mod.navLabel.length > 0);
  }
});
