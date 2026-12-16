import {
  ETypeLine
} from '../enum';

export interface ILineGroupItem {
  text: string;
  children?: ILineGroup[];
}

export interface ILineGroup {
  type: ETypeLine;
  items: ILineGroupItem[];
}

export interface ILinesProps extends ILineGroup {
  html?: boolean;
}

export interface IIntlProps {
  text: string;
  lines?: boolean;
  html?: boolean;
}
