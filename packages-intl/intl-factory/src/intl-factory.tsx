import {
  ReactElement
} from 'react';

import intlFactoryCore, {
  IntlMessagesBase,
  IntlMessagesMap,
  IntlMessagesMerge,
  IntlValues
} from '@kcuf/intl-factory-core';
import IntlRc from '@kcuf/intl-rc';

import {
  IIntlFactoryOptions,
  IIntlInstructions,
  IIntlInstructionsOverride,
  IIntlFnX
} from './types';

/**
 * 获得 HTML 和多行字符串扩展了的 intl 方法
 */
export default function intlFactory<L extends string, M extends IntlMessagesBase, E extends IntlMessagesBase = never>(messagesMap: IntlMessagesMap<L, M>, {
  locale,
  defaultLocale,
  instructionSeparator = '!',
  htmlInstruction = 'html',
  linesInstruction = 'lines',
  extends: extended
}: IIntlFactoryOptions<E> = {}): IIntlFnX<IntlMessagesMerge<M, E>> {
  const intl = intlFactoryCore<L, M, E>(messagesMap, {
    locale,
    defaultLocale,
    extends: extended
  });
  
  /**
   * 检查 id 是否有特殊指令
   */
  function checkIdForInstructions(id: string): IIntlInstructions {
    const parts = id.split(instructionSeparator);
    
    return {
      html: parts.includes(htmlInstruction),
      lines: parts.includes(linesInstruction)
    };
  }
  
  const intlX = ((id: keyof IntlMessagesMerge<M, E>, values?: IntlValues | null, instructionsOverride?: IIntlInstructionsOverride): string | ReactElement => {
    const {
      lines,
      html,
      shouldEscapeValues
    } = {
      ...checkIdForInstructions(id as string),
      ...instructionsOverride
    };
    const text = values ? intl(id, values, shouldEscapeValues) : intl(id);
    
    if (!html && !lines) { // 没有特殊处理
      return text;
    }
    
    return <IntlRc {...{
      text,
      html,
      lines
    }} />;
  }) as IIntlFnX<IntlMessagesMerge<M, E>>;
  
  for (const k in intl) {
    (intlX as unknown as Record<string, unknown>)[k] = intl[k as keyof typeof intl];
  }
  
  return intlX;
}
