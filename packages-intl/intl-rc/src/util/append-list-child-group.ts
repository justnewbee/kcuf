import {
  ILineGroup
} from '../types';

export default function appendListChildGroup(parent: ILineGroup, child: ILineGroup): void {
  const lastItem = parent.items[parent.items.length - 1];
  
  if (!lastItem) {
    return;
  }
  
  if (!lastItem.children) {
    lastItem.children = [];
  }
  
  lastItem.children.push(child);
}
