#!/usr/bin/env node
/* @layer tooling-scripts @kind entry */
import { runThreadBin } from '../src/brock/brock-cli.mjs';

process.exitCode = await runThreadBin(process.argv.slice(2));
