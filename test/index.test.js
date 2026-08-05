import assert from 'node:assert/strict';
import test from 'node:test';

import { loadDefaultIndex, lookupPostalSectorCandidates, parseGeoNamesPostalRows, searchLocalityCandidates } from '../src/index.js';

test('loads the attributed Chile GeoNames snapshot as postal-sector candidates', () => {
  const index = loadDefaultIndex();
  const [candidate] = lookupPostalSectorCandidates(index, '2340000');

  assert.equal(index.records.length, 346);
  assert.equal(candidate.countryCode, 'CL');
  assert.equal(candidate.postalCode, '2340000');
  assert.equal(candidate.administrativeArea, 'Región de Valparaíso');
  assert.equal(candidate.sourceLicense, 'CC BY 4.0');
  assert.equal(candidate.manualReviewRequired, true);
  assert.match(candidate.limitations[0], /house number/);
});

test('supports locality search without exposing source coordinates', () => {
  const index = loadDefaultIndex();
  const results = searchLocalityCandidates(index, 'Valparaíso');

  assert.ok(results.some((candidate) => candidate.postalCode === '2340000'));
  assert.equal(Object.hasOwn(results[0], 'latitude'), false);
  assert.equal(Object.hasOwn(results[0], 'longitude'), false);
});

test('rejects full and malformed codes, retaining only Chile broad postal sectors', () => {
  const index = parseGeoNamesPostalRows([
    'CL\t9900000\tSynthetic locality\tSynthetic region\t99',
    'CL\t9900001\tFull code not available\tSynthetic region\t99',
    'CL\t9900\tMalformed\tSynthetic region\t99',
    'PE\t9900000\tWrong country\tSynthetic region\t99',
  ].join('\n'));

  assert.equal(index.records.length, 1);
  assert.deepEqual(lookupPostalSectorCandidates(index, '9900001'), []);
  assert.deepEqual(searchLocalityCandidates(index, ''), []);
});
