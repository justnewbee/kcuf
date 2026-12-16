import {
  ETypeLine
} from '../enum';
import {
  ILineGroup
} from '../types';

import createLineGroupItem from './create-line-group-item';

export default function createListGroup(type: ETypeLine.UL | ETypeLine.OL, line: string): ILineGroup {
  return {
    type,
    items: [createLineGroupItem(type, line)]
  };
}
