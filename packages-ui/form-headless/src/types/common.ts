import {
  ReactNode
} from 'react';

// export interface IFormItemLabelProps {
//   content: string | ReactElement;
//   width?: string;
//   textAlign?: string;
// }

export interface IFormItemProps {
  key?: string;
  label?: ReactNode;
  content: ReactNode;
  help?: ReactNode;
}

export type TFormItem = IFormItemProps | null;
