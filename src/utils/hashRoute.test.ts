import test from 'node:test';
import assert from 'node:assert/strict';
import {buildHashRoute, parseHashRoute, parseHashState} from './hashRoute';

test('parseHashRoute maps empty or root hashes to home', () => {
  assert.equal(parseHashRoute(''), 'home');
  assert.equal(parseHashRoute('#'), 'home');
  assert.equal(parseHashRoute('#/'), 'home');
});

test('parseHashRoute resolves the 5 active module routes', () => {
  assert.equal(parseHashRoute('#/awareness'), 'awareness');
  assert.equal(parseHashRoute('#/legal'), 'legal');
  assert.equal(parseHashRoute('#/sos'), 'sos');
  assert.equal(parseHashRoute('#/quiz'), 'quiz');
  assert.equal(parseHashRoute('#/settings'), 'settings');
});

test('parseHashRoute safely falls back to home for unknown or unconfigured slots', () => {
  assert.equal(parseHashRoute('#/unknown'), 'home');
  assert.equal(parseHashRoute('#/slot6'), 'home');
  assert.equal(parseHashRoute('#/slot7'), 'home');
});

test('parseHashState parses optional topic IDs for awareness and legal routes', () => {
  assert.deepEqual(parseHashState('#/awareness/14'), {
    route: 'awareness',
    topicId: 14,
  });
  assert.deepEqual(parseHashState('#/legal/24'), {
    route: 'legal',
    topicId: 24,
  });
  assert.deepEqual(parseHashState('#/awareness/invalid'), {
    route: 'awareness',
    topicId: null,
  });
  assert.deepEqual(parseHashState('#/sos/10'), {
    route: 'sos',
    topicId: null,
  });
});

test('buildHashRoute builds GitHub Pages safe hash URLs', () => {
  assert.equal(buildHashRoute('home'), '#/');
  assert.equal(buildHashRoute('legal'), '#/legal');
  assert.equal(buildHashRoute('sos'), '#/sos');
  assert.equal(buildHashRoute('awareness', 14), '#/awareness/14');
  assert.equal(buildHashRoute('legal', 24), '#/legal/24');
});
