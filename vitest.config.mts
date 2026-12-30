import { configDefaults, defineConfig } from "vitest/config";

// This check reads package.json in parent folders, so it fails in a sandboxed worktree inside the repo.
process.env.VITEST_SKIP_INSTALL_CHECKS = "1";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    environment: "happy-dom",
    // Testing Library needs this to clean up the page between tests.
    globals: true,
    // Skip worktrees that agents create inside the repo, for example in .claude/worktrees.
    exclude: [...configDefaults.exclude, "**/.*/**"],
  },
});
