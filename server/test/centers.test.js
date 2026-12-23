import assert from 'node:assert/strict';
import { test } from 'node:test';
import express from 'express';
import { centerRoutes, readCenters } from '../src/centers.js';

test('reads quotes, Windows line ends and extra columns', () => {
  const centers = readCenters('\uFEFFState,Manager,Name,City,Code\r\nBihar,X,"A ""One"", Main Road",Patna,1-BIH\r\nGoa,,B,,2-GOA\r\n');
  assert.deepEqual(centers, [
    { code: '1-BIH', name: 'A "One", Main Road', city: 'Patna', state: 'Bihar' },
    { code: '2-GOA', name: 'B', city: '', state: 'Goa' },
  ]);
  assert.throws(() => readCenters('name,city\nA,B'), /code, state/);
});

test('searches the real list by state, city, name and code', async () => {
  const server = express().use(centerRoutes()).listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const search = async (query) => (await fetch(`http://localhost:${server.address().port}/?${query}`)).json();
  assert.ok((await search('state=Rajasthan&q=kota')).total > 0);
  assert.equal((await search('q=136-raj')).centers[0].name, 'Khandelwal Computers');
  assert.equal((await search('state=Rajasthan&q=nothing-like-this')).total, 0);
  server.close();
});
