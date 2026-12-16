import {
  ETypeLine
} from '../enum';
import {
  ILineGroup
} from '../types';

import createLineGroupItem from './create-line-group-item';

export default function createLineGroup(type: ETypeLine, items: string[]): ILineGroup {
  if (type === ETypeLine.HR) {
    return {
      type,
      items: []
    };
  }
  
  return {
    type,
    items: items.map(v => createLineGroupItem(type, v))
  };
}
