/** @jsxRuntime automatic */
/** @jsxImportSource hono/jsx */
import { APP_NAME, GITHUB_REPO, DOCS_URL, APP_VERSION } from '../constants.js';

export const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer class="mt-12 py-5 border-t border-zinc-200 dark:border-zinc-800">
            <div class="max-w-3xl mx-auto px-4 sm:px-6">
                <div class="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <div class="flex items-center gap-2">
                        <span>© {currentYear} {APP_NAME}</span>
                        <span class="text-zinc-300 dark:text-zinc-700">·</span>
                        <a
                            href={`${GITHUB_REPO}/releases/tag/v${APP_VERSION}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="font-mono hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
                            title={`View release notes for v${APP_VERSION}`}
                        >
                            v{APP_VERSION}
                        </a>
                    </div>

                    <div class="flex items-center gap-4">
                        <a
                            href={DOCS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
                        >
                            Docs
                        </a>
                        <a
                            href={GITHUB_REPO}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
                        >
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
