export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', ['feat', 'fix', 'chore', 'docs', 'refactor', 'test', 'ci', 'style']],
    'subject-min-length': [2, 'always', 10],
    'header-max-length': [2, 'always', 100],
  },
};
