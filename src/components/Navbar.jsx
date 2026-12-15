/** @jsxRuntime automatic */
/** @jsxImportSource hono/jsx */
import { APP_NAME, APP_VERSION, GITHUB_REPO, DOCS_URL } from '../constants.js';

export const Navbar = () => {
    return (
        <nav class="w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
            <div class="max-w-3xl mx-auto px-4 sm:px-6">
                <div class="flex items-center justify-between h-14">
                    <a href="#" class="flex items-center gap-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:text-zinc-700 dark:hover:text-white transition-colors">
                        <img src="/favicon.ico" alt={`${APP_NAME} logo`} class="w-5 h-5 rounded" />
                        <span>{APP_NAME}</span>
                        <span class="font-mono text-[11px] font-normal px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                            v{APP_VERSION}
                        </span>
                    </a>
                    <div class="flex items-center gap-1">
                        <a
                            href={DOCS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="px-2.5 py-1.5 text-zinc-600 dark:text-zinc-400 text-xs font-medium rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors flex items-center gap-1.5"
                        >
                            <i class="fas fa-book text-xs"></i>
                            <span>Docs</span>
                        </a>
                        <a
                            href={GITHUB_REPO}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="px-2.5 py-1.5 text-zinc-600 dark:text-zinc-400 text-xs font-medium rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors flex items-center gap-1.5"
                        >
                            <i class="fab fa-github text-xs"></i>
                            <span>GitHub</span>
                        </a>
                        <button
                            type="button"
                            class="w-8 h-8 flex items-center justify-center rounded-md text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
                            x-on:click="toggleDarkMode()"
                            aria-label="Toggle dark mode"
                        >
                            <i class="fas text-xs" x-bind:class="darkMode ? 'fa-sun' : 'fa-moon'"></i>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};
