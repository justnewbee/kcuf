import {
  describe,
  test,
  expect
} from 'vitest';

import sanitizeHtml from '../src/util/sanitize-html';

describe('sanitizeHtml(html: string): string', () => {
  test('removes script tags together with their content', () => {
    expect(sanitizeHtml('Hello<script>alert(1)</script>World')).toBe('HelloWorld');
    expect(sanitizeHtml('Hello<script src="https://example.com/x.js"></script>World')).toBe('HelloWorld');
  });
  
  test('removes style tags together with their content', () => {
    expect(sanitizeHtml('Hello<style>body { color: red; }</style>World')).toBe('HelloWorld');
  });
  
  test('strips onload and onerror attributes from img tags', () => {
    expect(sanitizeHtml('<img src="x" onerror="alert(1)" onload=\'alert(2)\'>')).toBe('<img src="x">');
    expect(sanitizeHtml('<img src="x"onerror=alert(1)>')).toBe('<img src="x">');
  });
  
  test('handles uppercase tags and attributes', () => {
    expect(sanitizeHtml('<SCRIPT>alert(1)</SCRIPT><STYLE>body{}</STYLE>')).toBe('');
    expect(sanitizeHtml('<IMG SRC="x" ONERROR="alert(1)" ONLOAD="alert(2)">')).toBe('<IMG SRC="x">');
  });
  
  test('keeps other markup unchanged', () => {
    expect(sanitizeHtml('Hello, <strong>World</strong>! <img src="x">')).toBe('Hello, <strong>World</strong>! <img src="x">');
  });
});
