import {
  ReactElement
} from 'react';

import {
  IntlMessagesBase,
  IntlValues,
  IntlFn
} from '@kcuf/intl-factory-core';

export interface IIntlFactoryOptions {
  locale?: string;
  defaultLocale?: string;
  instructionSeparator?: string;
  htmlInstruction?: string;
  linesInstruction?: string;
}

export interface IIntlInstructions {
  html?: boolean;
  lines?: boolean;
}

export interface IIntlInstructionsOverride extends IIntlInstructions {
  shouldEscapeValues?: boolean;
}

export interface IIntlX<M extends IntlMessagesBase> extends IntlFn<M> {
  // 通常返回 string，若 key 或 instructionsOverride 中带了指令，则可能返回 ReactElement
  <T extends boolean>(id: keyof M, values?: IntlValues | null, instructionsOverride?: IIntlInstructionsOverride): T extends true ? ReactElement : string;
}
