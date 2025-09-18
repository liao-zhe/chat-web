// 导入Vue的ESLint插件
import pluginVue from 'eslint-plugin-vue';
// 导入Vue + TypeScript的ESLint配置工具和预设配置
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
// 导入跳过Prettier格式化的配置
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';

export default defineConfigWithVueTs(
  {
    // 定义需要进行lint检查的文件
    name: 'app/files-to-lint',
    files: ['**/*.{js,jsx,ts,mts,tsx,vue}'] // 包含所有js/ts/vue相关文件
  },
  {
    // 定义不需要进行lint检查的文件
    name: 'app/files-to-ignore',
    ignores: [
      '**/dist/**',
      '**/dist-ssr/**',
      '**/coverage/**',
      '**/node_modules/**',
      '**/public/**',
      '**/*.config.js',
      '**/*.config.cjs',
      '**/*.d.ts',
      '!src/**/*.d.ts'
    ] // 忽略构建输出和测试覆盖率文件
  },
  // 使用Vue ESLint的基础规则集
  pluginVue.configs['flat/essential'],
  // 使用Vue + TypeScript推荐配置
  vueTsConfigs.recommended,
  // 跳过与Prettier冲突的格式化规则
  skipFormatting,
  {
    // 自定义ESLint规则
    name: 'app/custom-rules',
    rules: {
      // 要求组件名称必须是多个单词(忽略index和App)
      'vue/multi-word-component-names': [
        'error',
        {
          ignores: ['index', 'App']
        }
      ],
      // 配置 .vue 文件中 <template>、<script> 和 <style> 标签的顺序
      'vue/block-order': [
        'error',
        {
          order: ['template', 'script', 'style']
        }
      ],
      // 配置 .vue 文件中 <script> 标签的 lang 属性</script>
      'vue/block-lang': [
        'error',
        {
          script: {
            lang: ['ts', 'tsx']
          }
        }
      ],

      // 关闭TypeScript的any类型检查
      '@typescript-eslint/no-explicit-any': 'off'
    }
  }
);
