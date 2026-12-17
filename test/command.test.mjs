import test from 'node:test';
import assert from 'node:assert/strict';
import {runCommand} from '../src/command.mjs';
import * as analysis from '../vendor/core.mjs';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../examples/snapshot.json',import.meta.url),'utf8'));
test('inspect fixture',()=>assert.equal(runCommand(['inspect','fixture'],read,analysis).edges.length,1));
test('impact',()=>assert.equal(runCommand(['impact','fixture','0x'+'b'.repeat(40)],read,analysis).affected.length,1));
test('unknown command fails',()=>assert.throws(()=>runCommand(['no'],read,analysis)));
