/** @jsxRuntime automatic */
/** @jsxImportSource hono/jsx */
import { APP_VERSION, GITHUB_REPO, GITHUB_API_RELEASES, DOCS_URL } from '../constants.js';

// UpdateChecker Component - Renders a toast notification when a new version is available
export const UpdateChecker = () => {
    const xData = `updateChecker('${APP_VERSION}', '${GITHUB_API_RELEASES}')`;
    const releaseUrl = `${GITHUB_REPO}/releases/latest`;
    const updateGuideUrl = `${DOCS_URL}/guide/faq#使用-vercel-cloudflare-快速部署按钮后-如何同步上游更新`;
    
    return (
        <div
            x-data={xData}
            x-show="showUpdateToast"
            x-cloak
            x-transition:enter="transition ease-out duration-300"
            x-transition:enter-start="opacity-0 translate-y-2"
            x-transition:enter-end="opacity-100 translate-y-0"
            x-transition:leave="transition ease-in duration-200"
            x-transition:leave-start="opacity-100 translate-y-0"
            x-transition:leave-end="opacity-0 translate-y-2"
            class="fixed bottom-6 right-6 z-50 max-w-sm"
        >
            <div class="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-sm p-3.5">
                <div class="flex items-start gap-3">
                    <div class="flex-shrink-0 pt-0.5">
                        <i class="fas fa-arrow-up text-primary-600 dark:text-primary-400 text-xs"></i>
                    </div>
                    <div class="flex-1 min-w-0">
                        <h4 class="text-xs font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                            <span x-text="i18n.newVersionAvailable || 'New Version Available'"></span>
                            <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700" x-text="'v' + latestVersion"></span>
                        </h4>
                        <div class="mt-2.5 flex items-center gap-3 flex-wrap">
                            <a
                                href={releaseUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                class="text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline"
                            >
                                <span x-text="i18n.viewRelease || 'View Release'"></span>
                            </a>
                            <div class="w-px h-3 bg-zinc-200 dark:bg-zinc-800"></div>
                            <button
                                type="button"
                                x-on:click="dismissUpdate()"
                                class="text-xs font-medium text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                            >
                                <span x-text="i18n.later || 'Later'"></span>
                            </button>
                            <div class="w-px h-3 bg-zinc-200 dark:bg-zinc-800"></div>
                            <a
                                href={updateGuideUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                class="text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors flex items-center gap-1"
                            >
                                <i class="fas fa-book text-[11px]"></i>
                                <span x-text="i18n.updateGuide || 'Update Guide'"></span>
                            </a>
                        </div>
                    </div>
                    <button
                        type="button"
                        x-on:click="dismissUpdate()"
                        class="flex-shrink-0 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                        aria-label="Close"
                    >
                        <i class="fas fa-times text-xs"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

