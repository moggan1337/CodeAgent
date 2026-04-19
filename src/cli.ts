#!/usr/bin/env node
import { CodeGenerator } from './index.js';
const gen = new CodeGenerator();
console.log(await gen.generate('typescript', process.argv[2] || 'TODO'));
