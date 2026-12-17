#!/usr/bin/env node
import {readFileSync} from 'node:fs';
import * as analysis from '../vendor/core.mjs';
import {runCommand} from './command.mjs';
try { const result=runCommand(process.argv.slice(2),p=>JSON.parse(readFileSync(p,'utf8')),analysis); console.log(JSON.stringify(result,null,2)); } catch (error) { console.error(error.message); process.exitCode=1; }
