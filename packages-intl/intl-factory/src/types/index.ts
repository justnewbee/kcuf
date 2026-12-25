import {
  ReactElement
} from 'react';

import {
  IntlValues,
  IntlMessagesBase,
  IntlFactoryOptions,
  IntlFn
} from '@kcuf/intl-factory-core';

export interface IIntlFactoryOptions<E extends IntlMessagesBase = never> extends Omit<IntlFactoryOptions<E>, 'extends'> {
  instructionSeparator?: string;
  htmlInstruction?: string;
  linesInstruction?: string;
  extends?: IntlFn<E> | IIntlFnX<E>;
}

export interface IIntlInstructions {
  html?: boolean;
  lines?: boolean;
}

export interface IIntlInstructionsOverride extends IIntlInstructions {
  shouldEscapeValues?: boolean;
}

export interface IIntlFnX<M extends IntlMessagesBase> extends IntlFn<M> {
  // 通常返回 string，若 key 或 instructionsOverride 中带了指令，则可能返回 ReactElement
  <T extends true>(id: keyof M, values?: IntlValues | null, instructionsOverride?: IIntlInstructionsOverride): T extends true ? ReactElement : string;
}
