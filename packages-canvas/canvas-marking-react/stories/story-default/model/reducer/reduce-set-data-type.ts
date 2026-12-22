import {
  produce
} from 'immer';

import {
  EDataType
} from '../enum';
import {
  IModelState
} from '../types';
import {
  getDataImage,
  getDataMarkings
} from '../util';

export default function reduceSetDataType(state: IModelState, payload: EDataType): IModelState {
  return produce(state, draft => {
    draft.dataType = payload;
    draft.image = getDataImage(payload);
    draft.markings = getDataMarkings(payload);
  });
}
