// eslint-disable-next-line no-undef
module.exports = {
  extends: 'npm-package-json-lint-config-default',
  rules: { // rules ref: https://npmpackagejsonlint.org/docs/rules
    // required stuff
    'require-description': 'error',
    'require-keywords': 'error',
    'require-license': 'error',
    'require-author': 'error',
    'require-bugs': 'error',
    'require-repository': 'error',
    'require-homepage': 'error',
    // format
    'name-format': 'error',
    'version-format': 'error',
    'description-format': ['error', {
      requireCapitalFirstLetter: true,
      requireEndingPeriod: true
    }],
    // no- / prefer-
    'no-repeated-dependencies': 'error',
    'no-duplicate-properties': 'error',
    'prefer-alphabetical-peerDependencies': 'error',
    'prefer-alphabetical-dependencies': 'error',
    'prefer-alphabetical-devDependencies': 'error',
    'prefer-alphabetical-optionalDependencies': 'error',
    'prefer-alphabetical-bundledDependencies': 'error',
    'prefer-property-order': ['error', [ // Partially from the order in https://docs.npmjs.com/cli/v10/configuring-npm/package-json
      // basic info (human-facing "about")
      'name',
      'version',
      'description',
      'keywords',
      'license',
      'type',
      'private',
      // link, people, repo, publish
      'homepage',
      'repository',
      'bugs',
      'author', // omitted non-standard "authors"
      'contributors',
      'funding',
      'publishConfig',
      // output
      'sideEffects',
      'files', // omitted legacy "directories"
      'exports',
      'imports',
      'main',
      'module',
      'browser',
      'types', // omitted "typesVersions"
      'bin',
      'man',
      // env
      'devEngines',
      'engines',
      'os',
      'cpu',
      'packageManager',
      // monorepo
      'workspaces',
      // deps
      'dependencies',
      'devDependencies',
      'peerDependencies',
      'peerDependenciesMeta',
      'bundleDependencies', // omitted alias "bundledDependencies"
      'optionalDependencies',
      'overrides', // omitted non-standard "resolutions" which is from yarn v1
      // tooling config
      'browserslist',
      'babel',
      'browserify',
      'eslintConfig',
      'stylelint',
      'prettier',
      'lint-staged',
      'pre-commit',
      'npmpackagejsonlint',
      'jest',
      'ava',
      'nyc',
      // npm runtime (config -> npm_package_config_* env, scripts)
      'config',
      'scripts'
    ]]
  }
};
