# Publish Checklist

## Before Publishing

1. **Create GitHub repo** (if not done):
   ```bash
   git init
   git add .
   git commit -m "Initial release"
   git remote add origin https://github.com/iulia_cyber/medusa-plugin-recently-view.git
   git push -u origin main
   ```

## Publish to npm

```bash
cd medusa-plugin-recently-view

# Login (one-time)
npm login

# Publish (prepublishOnly will run build automatically)
npm publish
```

For scoped package (`@iulia_cyber/medusa-plugin-recently-view`):
```bash
npm publish --access public
```

## Verify

After publishing, verify at:
- https://www.npmjs.com/package/medusa-plugin-recently-view
