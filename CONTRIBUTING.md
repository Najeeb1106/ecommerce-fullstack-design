# Contributing to ShopHub

We welcome contributions to the ShopHub eCommerce project! To maintain the highest standards of engineering excellence, please adhere to these guidelines.

---

## 🛠️ Git Workflow & Branching Strategy

To keep the release history clean and avoid bugs, please follow our branching standard:

* **`main`:** Production-stable branch. Never commit directly to `main`.
* **`develop`:** Integration branch for staging.
* **`feature/<name>`:** Workflows, components, or modules. Always branch from `develop`.

### Pull Request (PR) Checklist
Before submitting a PR:
1. Ensure all code changes are linted cleanly (`npm run lint`).
2. Run Vite builds to confirm no compilation warnings (`npm run build`).
3. Execute the full integration suite (`node test_api.js`) and guarantee a **100% success rate**.

---

## 📝 Commit Message Standard

We use the **Conventional Commits** specification. Write messages in the imperative mood, lowercase, with a maximum length of 72 characters:

```bash
feat(auth): add JWT refresh token rotation
fix(api): resolve race condition in profile endpoint
docs(readme): add installation guide for macOS
```

Thank you for contributing to ShopHub! 🚀
