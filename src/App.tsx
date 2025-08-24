function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="rounded-2xl bg-gray-800 p-8 shadow-lg">
          <h1 className="text-center text-4xl font-bold tracking-tight">
            Vite + React + TypeScript Template
          </h1>

          <p className="mt-6 text-center leading-relaxed text-gray-400">
            A React + Vite + TypeScript template pre-configured with modern
            tools to enforce consistency, catch errors early, and keep your
            codebase maintainable. It follows industry best practices and coding
            standards, giving you a solid foundation for scalable,
            professional-grade projects.
          </p>

          <hr className="my-10 border-gray-700" />

          <div>
            <h2 className="text-xl font-semibold">Included Tools</h2>
            <ul className="mt-4 list-disc space-y-3 pl-6 text-gray-300">
              <li>
                <span className="font-medium text-indigo-300">Vite</span> – a
                lightning-fast build tool and dev server.
              </li>
              <li>
                <span className="font-medium text-indigo-300">React 19</span> –
                component-based architecture for building UIs.
              </li>
              <li>
                <span className="font-medium text-indigo-300">TypeScript</span>{" "}
                – adds static typing to prevent common runtime errors.
              </li>
              <li>
                <span className="font-medium text-indigo-300">
                  Tailwind CSS
                </span>{" "}
                – a utility-first CSS framework for styling directly in your
                markup.
              </li>
              <li>
                <span className="font-medium text-indigo-300">clsx</span> – a
                small helper to conditionally combine class names.
              </li>
              <li>
                <span className="font-medium text-indigo-300">ESLint</span> –
                enforces code quality, detects potential bugs, and ensures
                adherence to coding standards.
              </li>
              <li>
                <span className="font-medium text-indigo-300">Prettier</span> –
                a code formatter that ensures consistent style, with a Tailwind
                plugin to auto-sort utility classes.
              </li>
              <li>
                <span className="font-medium text-indigo-300">Husky</span> –
                runs automated checks (linting, formatting, type checks) before
                commits and pushes.
              </li>
              <li>
                <span className="font-medium text-indigo-300">lint-staged</span>{" "}
                – speeds up workflow by only linting/formatting staged files in
                commits.
              </li>
              <li>
                <span className="font-medium text-indigo-300">Commitlint</span>{" "}
                – enforces conventional commit messages for a clean, structured
                Git history.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
