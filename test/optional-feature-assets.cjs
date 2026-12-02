const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { mkdtempSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const Ajv = require('ajv');
const schema = require('../json-schema/schema.json');
const example = require('../examples/item.json');

const validate = new Ajv({ strict: false, validateFormats: false }).compile(schema);
const feature = {
  type: 'Feature',
  stac_extensions: [schema.$id],
  properties: { 'insar:temporal_baseline': 12 }
};

assert.equal(validate(feature), true, JSON.stringify(validate.errors));
assert.equal(validate({
  ...feature,
  assets: { phase: { 'insar:temporal_baseline': 12 } }
}), true);
assert.equal(validate({
  ...feature,
  assets: { phase: { 'insar:temporal_baseline': '12' } }
}), false);
assert.ok(validate.errors.some(error =>
  error.instancePath === '/assets/phase/insar:temporal_baseline' && error.keyword === 'type'
));

const tempDir = mkdtempSync(join(tmpdir(), 'insar-core-item-'));
try {
  const itemPath = join(tempDir, 'item.json');
  const item = { ...example, stac_extensions: [] };
  delete item.assets;
  writeFileSync(itemPath, JSON.stringify(item));
  const result = spawnSync(process.execPath, [
    require.resolve('stac-node-validator/bin/cli.js'), itemPath
  ], { encoding: 'utf8' });
  assert.ifError(result.error);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stdout, /Item: invalid/);
  assert.match(result.stderr, /missingProperty: 'assets'/);
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}

console.log('InSAR Feature and core STAC Item asset requirements verified.');
