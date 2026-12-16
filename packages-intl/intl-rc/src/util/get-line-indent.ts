const REG_INDENT = /^[ \t]*/;

export default function getLineIndent(str: string): number {
  return REG_INDENT.exec(str)?.[0].length ?? 0;
}
