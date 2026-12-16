import {
  ReactElement
} from 'react';

import intlFactoryCore, {
  IntlMessagesBase,
  IntlMessagesMap,
  IntlValues
} from '@kcuf/intl-factory-core';
import IntlRc from '@kcuf/intl-rc';

import {
  IIntlFactoryOptions,
  IIntlInstructions,
  IIntlX
} from './types';

/**
 * 获得 HTML 和多行字符串扩展了的 intl 方法
 */
export default function intlFactory<M extends IntlMessagesBase>(messagesMap: IntlMessagesMap<M>, {
  locale,
  defaultLocale,
  instructionSeparator = '!',
  htmlInstruction = 'html',
  linesInstruction = 'lines'
}: IIntlFactoryOptions = {}): IIntlX<M> {
  const intlCore = intlFactoryCore(messagesMap, locale, defaultLocale);
  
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
  
  const t = ((id: keyof M, values?: IntlValues | null, instructionsExtra?: IIntlInstructions): string | ReactElement => {
    const {
      lines,
      html
    } = {
      ...checkIdForInstructions(id as string),
      ...instructionsExtra
    };
    const text = values ? intlCore(id, values, html) : intlCore(id);
    
    if (!html && !lines) { // 没有特殊处理
      return text;
    }
    
    return <IntlRc {...{
      text,
      html,
      lines
    }} />;
  }) as IIntlX<M>;
  
  for (const k in intlCore) {
    (t as unknown as Record<string, unknown>)[k] = intlCore[k as keyof typeof intlCore];
  }
  
  return t;
}
