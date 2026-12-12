### next.config

```js
import nextra from 'nextra';

const withNextra = nextra({
  theme: 'nextra-theme-docs',
  themeConfig: './src/kit-theme/kit.config.tsx',
});

export default withNextra();
```
