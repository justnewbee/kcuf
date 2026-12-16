import {
  ETypeLine
} from '../enum';
import {
  ILineGroup
} from '../types';

import determineLineType from './determin-line-type';
import createLineGroup from './create-line-group';
import createLineGroupItem from './create-line-group-item';
import getLineIndent from './get-line-indent';
import createListGroup from './create-list-group';
import appendListChildGroup from './append-list-child-group';

interface IListFrame {
  indent: number;
  group: ILineGroup;
}

/**
 * 将纯文本数组转换成渲染所需的数组，列表按缩进嵌套
 */
export default function parseLines(arr: string[]): ILineGroup[] {
  const results: ILineGroup[] = [];
  const stack: IListFrame[] = [];
  
  arr.forEach(v => {
    const type = determineLineType(v);
    const lastGroup = results[results.length - 1];
    
    if (type !== ETypeLine.UL && type !== ETypeLine.OL) { // 段落与分隔线始终在顶层，并结束当前列表上下文
      stack.length = 0;
      
      if (lastGroup?.type === type) {
        if (type !== ETypeLine.HR) {
          lastGroup.items.push(createLineGroupItem(type, v));
        }
      } else {
        results.push(createLineGroup(type, [v]));
      }
      
      return;
    }
    
    const indent = getLineIndent(v);
    const item = createLineGroupItem(type, v);
    let frame = stack[stack.length - 1];
    
    if (!frame) {
      const group = createListGroup(type, v);
      
      results.push(group);
      stack.push({
        indent,
        group
      });
      
      return;
    }
    
    if (indent > frame.indent) { // 更深缩进，作为上一列表项的嵌套子列表
      const group = createListGroup(type, v);
      
      appendListChildGroup(frame.group, group);
      stack.push({
        indent,
        group
      });
      
      return;
    }
    
    let top = stack[stack.length - 1];
    
    while (top && top.indent > indent) {
      stack.pop();
      top = stack[stack.length - 1];
    }
    
    frame = stack[stack.length - 1];
    
    if (!frame) { // 缩进小于首层列表，回归顶层
      if (lastGroup?.type === type) {
        lastGroup.items.push(item);
        stack.push({
          indent,
          group: lastGroup
        });
      } else {
        const group = createListGroup(type, v);
        
        results.push(group);
        stack.push({
          indent,
          group
        });
      }
      
      return;
    }
    
    if (indent === frame.indent) {
      if (frame.group.type === type) {
        frame.group.items.push(item);
        
        return;
      }
      
      stack.pop(); // 同缩进但类型改变，开启同级的新列表
      
      const group = createListGroup(type, v);
      const parent = stack[stack.length - 1];
      
      if (parent) {
        appendListChildGroup(parent.group, group);
      } else {
        results.push(group);
      }
      
      stack.push({
        indent,
        group
      });
      
      return;
    }
    
    const group = createListGroup(type, v); // 弹出更深层级后仍比当前层深
    
    appendListChildGroup(frame.group, group);
    stack.push({
      indent,
      group
    });
  });
  
  return results;
}
