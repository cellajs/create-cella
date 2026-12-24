#!/usr/bin/env tsx

import { mkdir, readdir, rm } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { writeAppFiles } from './app-files';
import { makeRepository } from './app-repo';
import pc from './colors';
import { appIndexRule, isAppIndex } from './dev-ports';
import { cliName, cliVersion, showBanner, showNextSteps, step, stopSpinner, warn } from './display';
import { appSlugRule, askInputs, type Flags, isAppSlug, isEmail } from './inputs';
import { getTemplate } from './template';

const helpText = `Usage: ${cliName} [directory] [options]

Arguments:
  directory              the directory name for the new app

Options:
  -v, --version          output the current version of ${cliName}
  --template <path>      use a custom template (local git checkout or github:user/repo)
  --app-index <number>   set this app's number for its dev ports, ${appIndexRule}
  --admin-email <email>  set the admin email for the initial seed user
  -h, --help             display this help message`;

/** The flags of the command line; an unknown option, a second directory or an invalid value throws. */
function parseFlags(): Flags {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      version: { type: 'boolean', short: 'v' },
      help: { type: 'boolean', short: 'h' },
      template: { type: 'string' },
      'app-index': { type: 'string' },
      'admin-email': { type: 'string' },
    },
  });
  if (values.help || values.version) {
    console.info(values.help ? helpText : cliVersion);
    process.exit(0);
  }
  if (positionals.length > 1) throw new Error(`Too many arguments: ${positionals.join(' ')}`);

  const directory = positionals[0]?.trim() || undefined;
  if (directory && !isAppSlug(basename(resolve(directory)))) {
    throw new Error(`Invalid app name "${directory}": ${appSlugRule}.`);
  }
  const appIndex = values['app-index'] === undefined ? undefined : Number(values['app-index']);
  if (appIndex !== undefined && !isAppIndex(appIndex)) throw new Error(`App index must be ${appIndexRule}`);
  const adminEmail = values['admin-email'];
  if (adminEmail !== undefined && !isEmail(adminEmail)) {
    throw new Error('Admin email must be an address such as admin@example.com');
  }
  return { directory, template: values.template, appIndex, adminEmail };
}

async function main(): Promise<void> {
  const flags = parseFlags();
  showBanner();
  const inputs = await askInputs(flags);
  const { targetFolder } = inputs;

  // Until the app is made, a failure or a signal removes what the run wrote
  let undo = async () => {};
  const onSignal = (code: number) => () => {
    stopSpinner();
    void undo().finally(() => process.exit(code));
  };
  const onSigint = onSignal(130);
  const onSigterm = onSignal(143);
  process.once('SIGINT', onSigint).once('SIGTERM', onSigterm);

  let missing: string[];
  try {
    step('creating app folder');
    const createdFolder = await mkdir(targetFolder, { recursive: true });
    undo = () => removeOutput(targetFolder, createdFolder);
    const baseCommit = await getTemplate(inputs);
    step('cleaning template');
    missing = await writeAppFiles(inputs);
    step('initializing git');
    await makeRepository(targetFolder, baseCommit);
    step();
  } catch (error) {
    stopSpinner();
    await undo();
    throw error;
  } finally {
    process.off('SIGINT', onSigint).off('SIGTERM', onSigterm);
  }

  if (missing.length > 0) warn(`Not in the template, skipped: ${missing.join(', ')}`);
  showNextSteps(inputs);
}

/** Remove what a run wrote: the folders `mkdir` made, else everything in the target, which the run only accepts empty. */
async function removeOutput(targetFolder: string, createdFolder: string | undefined): Promise<void> {
  if (createdFolder) return rm(createdFolder, { recursive: true, force: true });
  const entries = await readdir(targetFolder);
  await Promise.all(entries.map((entry) => rm(join(targetFolder, entry), { recursive: true, force: true })));
}

main().catch((error) => {
  // Ctrl-c at a prompt. Its class lives in @inquirer/core, which is no direct dependency: match the name.
  if (error instanceof Error && error.name === 'ExitPromptError') process.exit(130);
  console.error(`${pc.red('✗')} ${pc.red(error instanceof Error ? error.message : String(error))}`);
  process.exit(1);
});
