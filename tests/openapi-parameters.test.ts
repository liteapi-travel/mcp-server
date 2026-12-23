import assert from 'node:assert/strict';
import { it } from 'node:test';
import { loadEndpointMap } from '../src/utils/catalog.js';
import { createToolInputShape } from '../src/utils/schema-converter.js';

it('exposes the referenced tour id as a required experience prebook input', () => {
  const endpoint = loadEndpointMap().get('prebook_experience_tour');
  assert.ok(endpoint);

  const tourId = endpoint.parameters.find((parameter) => parameter.name === 'id');
  assert.equal(tourId?.in, 'path');
  assert.equal(tourId?.required, true);

  const input = createToolInputShape(endpoint);
  assert.equal(input.id.safeParse('1218792').success, true);
  assert.equal(input.id.safeParse(undefined).success, false);
  assert.equal(input.booker.safeParse(undefined).success, true);
});
