import assert from 'node:assert/strict';
import { test } from 'node:test';

import { ALL_CAKES, todaysSpecial } from '../src/lib/cakes.js';
import {
  MAX_QUANTITY, addToCart, cartCount, cartTotal, readCart, setQuantity,
} from '../src/lib/cart.js';

test('every cake has its own id, name, photo and price', () => {
  for (const key of ['id', 'name', 'image']) {
    assert.equal(new Set(ALL_CAKES.map((cake) => cake[key])).size, ALL_CAKES.length, key);
  }
  assert.ok(ALL_CAKES.every((cake) => cake.price > 0 && cake.description));
});

test('the special stays the same all day and changes the next day', () => {
  const morning = todaysSpecial(new Date(2026, 10, 26, 0, 1));
  assert.equal(todaysSpecial(new Date(2026, 10, 26, 23, 59)).id, morning.id);
  assert.notEqual(todaysSpecial(new Date(2026, 10, 27)).id, morning.id);
});

test('adding, changing and removing cakes', () => {
  let cart = addToCart(addToCart({}, 'rose'), 'rose');
  cart = addToCart(cart, 'midnight');
  assert.equal(cartCount(cart), 3);
  assert.equal(cartTotal(cart, ALL_CAKES), 121.97);
  assert.deepEqual(setQuantity(cart, 'rose', 0), { midnight: 1 });
  assert.equal(setQuantity(cart, 'rose', 999).rose, MAX_QUANTITY);
});

test('a damaged saved cart is ignored', () => {
  assert.deepEqual(readCart('not json', ALL_CAKES), {});
  assert.deepEqual(readCart(null, ALL_CAKES), {});
  assert.deepEqual(readCart('{"rose":2,"gone":5,"midnight":"3"}', ALL_CAKES), { rose: 2 });
});
