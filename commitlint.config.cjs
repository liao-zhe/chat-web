module.exports = {
  // 继承的规则
  extends: ['@commitlint/config-conventional'],

  // @see: https://commitlint.js.org/#/reference-rules
  rules: {
    // subject 大小写不做校验
    'subject-case': [0],

    // 类型枚举
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'build', 'ci', 'chore', 'revert']
    ],

    'type-empty': [2, 'never'],
    'subject-empty': [2, 'never'],
    'subject-max-length': [2, 'always', 72],
    'header-max-length': [2, 'always', 100],

    // 新增规则
    'body-max-line-length': [2, 'always', 100],
    'footer-max-line-length': [2, 'always', 100]
  },

  // cz-git 配置
  prompt: {
    messages: {
      type: '选择你要提交的类型:',
      scope: '选择一个提交范围（可选）:',
      customScope: '请输入自定义的提交范围:',
      subject: '填写简短精炼的变更描述:\n',
      body: '填写更加详细的变更描述（可选）。使用 "|" 换行:\n',
      breaking: '列举非兼容性重大的变更（可选）。使用 "|" 换行:\n',
      footerPrefixesSelect: '选择关联issue前缀（可选）:',
      customFooterPrefix: '输入自定义issue前缀:',
      footer: '列举关联issue (可选) 例如: #31, #I3244:\n',
      confirmCommit: '是否提交或修改commit?'
    },
    types: [
      { value: 'feat', name: 'feat:     ✨ 新增功能', emoji: '✨' },
      { value: 'fix', name: 'fix:      🐛 修复缺陷', emoji: '🐛' },
      { value: 'docs', name: 'docs:     📚 文档变更', emoji: '📚' },
      { value: 'style', name: 'style:    💎 代码格式', emoji: '💎' },
      { value: 'refactor', name: 'refactor: 📦 代码重构', emoji: '📦' },
      { value: 'perf', name: 'perf:     🚀 性能优化', emoji: '🚀' },
      { value: 'test', name: 'test:     🚨 测试相关', emoji: '🚨' },
      { value: 'build', name: 'build:    🛠️  构建相关', emoji: '🛠️' },
      { value: 'ci', name: 'ci:       ⚙️  持续集成', emoji: '⚙️' },
      { value: 'chore', name: 'chore:    🗃️  其他修改', emoji: '🗃️' },
      { value: 'revert', name: 'revert:   ⏪ 回滚代码', emoji: '⏪' }
    ],
    useEmoji: true,
    emojiAlign: 'center',
    scopes: [],
    allowCustomScopes: true,
    allowEmptyScopes: true,
    customScopesAlign: 'bottom',
    customScopesAlias: 'custom',
    emptyScopesAlias: 'empty',
    upperCaseSubject: false,
    allowBreakingChanges: ['feat', 'fix'],
    breaklineNumber: 100,
    breaklineChar: '|',
    skipQuestions: [],
    issuePrefixes: [{ value: 'closed', name: 'closed:   ISSUES has been processed' }],
    customIssuePrefixAlign: 'top',
    emptyIssuePrefixAlias: 'skip',
    customIssuePrefixAlias: 'custom',
    allowCustomIssuePrefix: true,
    allowEmptyIssuePrefix: true,
    confirmColorize: true,
    maxHeaderLength: Infinity,
    maxSubjectLength: Infinity,
    minSubjectLength: 0,
    scopeOverrides: undefined,
    defaultBody: '',
    defaultIssues: '',
    defaultScope: '',
    defaultSubject: ''
  }
};
