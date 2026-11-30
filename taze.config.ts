import {
  defineConfig
} from 'taze';

// https://github.com/antfu-collective/taze?tab=readme-ov-file#config-file
export default defineConfig({
  mode: 'major',
  write: true, // write to package.json
  // ignorePaths: [],
  exclude: [ // ignore packages from bumping
    'typescript', // 暂时不要升 7，typescript-eslint 不支持 https://github.com/typescript-eslint/typescript-eslint/issues/10940
    'unfetch', // 5.0 输出的是 `.mjs` 对构建有要求...
    '@babel/*' // 暂时不能升级到 8，因为依赖包（如 antd）用到的 @babel/runtime 会导致构建失败
  ]
});
