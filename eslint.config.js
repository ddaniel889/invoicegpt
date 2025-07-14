const reactHooksOrder = require('eslint-plugin-react-hooks-order');

module.exports = [
  // Configuración general para todos los archivos JS/JSX
  // {
  //   files: ['**/*.{js,jsx,ts,tsx}'],
  //   ignores: ['**/node_modules/**', '**/dist/**', '**/build/**'],
  //   languageOptions: {
  //     parser: require('@babel/eslint-parser'),
  //     parserOptions: {
  //       ecmaVersion: 'latest',
  //       sourceType: 'module',
  //       ecmaFeatures: {
  //         jsx: true
  //       },
  //       requireConfigFile: false,
  //       babelOptions: {
  //         presets: ['@babel/preset-react']
  //       }
  //     }
  //   },
  //   rules: {
  //     'react/jsx-one-expression-per-line': 'off'
  //   }
  // },
  // Configuración específica para archivos que contienen React hooks
  // {
  //   files: ['**/*.{jsx,tsx}', '**/*.js', '**/*.ts'],
  //   ignores: ['**/node_modules/**', '**/dist/**', '**/build/**', '**/app/controllers/**', '**/app/services/**'],
  //   languageOptions: {
  //     parser: require('@babel/eslint-parser'),
  //     parserOptions: {
  //       ecmaVersion: 'latest',
  //       sourceType: 'module',
  //       ecmaFeatures: {
  //         jsx: true
  //       },
  //       requireConfigFile: false,
  //       babelOptions: {
  //         presets: ['@babel/preset-react']
  //       }
  //     }
  //   },
  //   plugins: {
  //     hooks: reactHooksOrder
  //   },
  //   rules: {
  //     // 'hooks/sort': [
  //     //   'error',
  //     //   {
  //     //     groups: [
  //     //       'useState',
  //     //       'useReducer',
  //     //       'useContext',
  //     //       'useRef',
  //     //       'useCallback',
  //     //       'useMemo',
  //     //       'useEffect',
  //     //       'useLayoutEffect'
  //     //     ]
  //     //   }
  //     // ]
  //   }
  // }
]; 