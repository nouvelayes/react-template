# React + Vite + TypeScript Template

A React + Vite + TypeScript template **pre-configured with modern development tools** to enforce consistency, catch errors early, and keep your codebase maintainable.  
It follows **industry best practices and coding standards**, giving you a solid foundation for scalable, professional-grade projects.

---

## 🚀 Features

- ⚡ **Vite** – lightning-fast build tool and dev server
- ⚛️ **React 19** – component-based architecture for building UIs
- 🛡 **TypeScript** – static typing to prevent common runtime errors
- 🎨 **Tailwind CSS** – utility-first CSS framework for styling
- 🎛 **clsx** – small helper for conditional class name management
- 🔍 **ESLint** – enforces code quality and detects potential bugs
- ✨ **Prettier** – consistent code formatting, with Tailwind plugin for utility class sorting
- 🐶 **Husky** – runs checks (linting, formatting, type-checks) automatically before commits/pushes
- 📌 **lint-staged** – optimizes pre-commit hooks by linting/formatting only staged files
- 📖 **Commitlint** – enforces conventional commits for a clean and structured Git history

---

## 📦 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/nouvelayes/react-template.git
cd react-template
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

---

## 🏗 Available Scripts

- `dev` – start development server with Vite
- `build` – type-check (`tsc -b`) and build for production
- `preview` – preview the production build
- `lint` – run ESLint across the codebase
- `type-check` – run TypeScript type checks without emitting files
- `prepare` – Husky setup (runs automatically after install)
- `commitlint` – validate commit messages

---

## 🔑 Commit Guidelines

This template uses Commitlint with Conventional Commits.  
Examples of valid commit messages:

- `feat: add user authentication`
- `fix: resolve navbar alignment issue`
- `chore: update dependencies`

This keeps Git history clean, structured, and ready for tools like changelogs or semantic versioning.

---

## 🛠 Recommended Setup

- Node.js: >=22.18.0 <23.0.0 (strictly enforced)
- Use an editor with ESLint + Prettier integration (e.g., VS Code with official extensions).
- Run npm run type-check before committing large changes to catch typing issues.

---

## 📜 License

This project is licensed under the [MIT License](./LICENSE) © 2025 Nouvel Ayes.
