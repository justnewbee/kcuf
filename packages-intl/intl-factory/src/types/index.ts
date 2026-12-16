import {
  ReactElement
} from 'react';

import {
  IntlMessagesBase,
  IntlValues,
  IntlCore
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

export interface IIntlX<M extends IntlMessagesBase> extends IntlCore {
  // 通常返回 string，若 key 或 instructionsOverride 中带了指令，则可能返回 ReactElement
  <T extends boolean>(id: keyof M, values?: IntlValues | null, instructionsOverride?: IIntlInstructions): T extends true ? ReactElement : string;
}
