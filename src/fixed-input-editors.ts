import {createFixedInputRegistration, fixedNumberBinding} from '@kubohiroya/turbowarp-extension-data-editor';
import type {FixedInputBinding, FixedInputEditorOptions} from '@kubohiroya/turbowarp-extension-data-editor';
import {fixedInputBundle} from './fixed-input-schema.js';

const extensionId = 'kubohiroyamarkdown';
const repository = 'turbowarp-markdown';
const number = (opcode: string, argument: string): FixedInputBinding =>
  fixedNumberBinding({argument, schemaBundle: fixedInputBundle(opcode, argument)});
const editor = (opcode: string, bindings: readonly FixedInputBinding[]): FixedInputEditorOptions => ({
  apiVersion: 1, extensionId, editorId: `${opcode}-fixed-inputs`, opcodes: [`${extensionId}_${opcode}`],
  contractId: `${repository}/${opcode}`, contractRevision: 'fixed-inputs-v1', bindings,
  validationContext: () => ({consumerId: repository, nowMs: 0, settings: null})
});

export const fixedInputEditors: readonly FixedInputEditorOptions[] = [
  editor('heading', [number('heading', 'LEVEL')])
];

export const fixedInputRegistration = (scratch: unknown) =>
  createFixedInputRegistration(scratch, () => fixedInputEditors, {waitForProject: true});
