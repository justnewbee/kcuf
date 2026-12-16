import {
  ETypeLine
} from '../enum';
import {
  ILineGroupItem
} from '../types';
import {
  REG_OL,
  REG_UL
} from '../const';

export default function createLineGroupItem(type: ETypeLine, line: string): ILineGroupItem {
  switch (type) {
  case ETypeLine.OL:
    return {
      text: line.replace(REG_OL, '')
    };
  case ETypeLine.UL:
    return {
      text: line.replace(REG_UL, '')
    };
  default:
    return {
      text: line
    };
  }
}
