/** @jsxRuntime automatic */
/** @jsxImportSource hono/jsx */
import { PREDEFINED_RULE_SETS, UNIFIED_RULES } from '../config/index.js';
import { CustomRules } from './CustomRules.jsx';
import { TextareaWithActions } from './TextareaWithActions.jsx';
import { ValidatedTextarea } from './ValidatedTextarea.jsx';
import { formLogicFn } from './formLogic.js';

const LINK_FIELDS = [
  { key: 'xray', labelKey: 'xrayLink' },
  { key: 'singbox', labelKey: 'singboxLink' },
  { key: 'clash', labelKey: 'clashLink' },
  { key: 'surge', labelKey: 'surgeLink' }
];

export const Form = (props) => {
  const { t, lang } = props;

  const translations = {
    processing: t('processing'),
    convert: t('convert'),
    saveConfigSuccess: t('saveConfigSuccess'),
    saveConfig: t('saveConfig'),
    savingConfig: t('savingConfig'),
    configContentRequired: t('configContentRequired'),
    configSaveFailed: t('configSaveFailed'),
    confirmClearConfig: t('confirmClearConfig'),
    confirmClearAll: t('confirmClearAll'),
    errorGeneratingLinks: t('errorGeneratingLinks'),
    shortenLinks: t('shortenLinks'),
    shortening: t('shortening'),
    alreadyShortened: t('alreadyShortened'),
    shortenFailed: t('shortenFailed'),
    customShortCode: t('customShortCode'),
    optional: t('optional'),
    customShortCodePlaceholder: t('customShortCodePlaceholder'),
    showFullLinks: t('showFullLinks')
  };

  const scriptContent = `
    window.APP_TRANSLATIONS = ${JSON.stringify(translations)};
    window.PREDEFINED_RULE_SETS = ${JSON.stringify(PREDEFINED_RULE_SETS)};
    window.APP_LANG = ${JSON.stringify(lang || 'zh-CN')};
    if (typeof __name === 'undefined') { var __name = function(fn) { return fn; }; }
    (${formLogicFn.toString()})();
  `;

  return (
    <div x-data="formData()" x-init="init()">
      <form {...{'x-on:submit.prevent': 'submitForm'}} class="space-y-4">

        {/* Primary Workspace Card */}
        <div class="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5">
          <TextareaWithActions
            id="input"
            name="input"
            label={t('shareUrls')}
            model="input"
            rows={5}
            variant="mono"
            textareaClass="text-base sm:text-sm leading-relaxed"
            placeholder={t('urlPlaceholder')}
            required
            labelActionsWrapperClass="flex gap-1.5"
            labelActions={[
              {
                key: 'paste',
                icon: 'fas fa-paste text-[11px]',
                label: t('paste'),
                hideLabelOnMobile: true,
                className:
                  'px-2 py-1 text-xs font-medium bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors flex items-center gap-1.5 cursor-pointer',
                title: t('paste'),
                attrs: {
                  'x-on:click': "navigator.clipboard.readText().then(text => input = text).catch(() => {})"
                }
              },
              {
                key: 'clear',
                icon: 'fas fa-times text-[11px]',
                label: t('clear'),
                hideLabelOnMobile: true,
                className:
                  'px-2 py-1 text-xs font-medium bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 rounded hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-900/40 transition-colors flex items-center gap-1.5 cursor-pointer',
                title: t('clear'),
                attrs: {
                  'x-on:click': "input = ''",
                  'x-show': 'input'
                }
              }
            ]}
          />

          {/* Compact Action Bar */}
          <div class="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div class="flex items-center gap-2 flex-wrap">
              <select
                id="selectedPredefinedRule"
                name="selectedPredefinedRule"
                x-model="selectedPredefinedRule"
                x-on:change="applyPredefinedRule()"
                aria-label={t('ruleSelection')}
                class="h-9 px-2.5 rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/70 text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200 cursor-pointer"
              >
                <option value="balanced">{t('balanced')}</option>
                <option value="minimal">{t('minimal')}</option>
                <option value="comprehensive">{t('comprehensive')}</option>
                <option value="custom">{t('custom')}</option>
              </select>

              <button
                type="button"
                x-on:click="showAdvanced = !showAdvanced"
                class="h-9 px-3 rounded-md border text-xs sm:text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer"
                x-bind:class="showAdvanced
                  ? 'border-zinc-900 dark:border-zinc-200 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                  : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'"
              >
                <i class="fas fa-sliders-h text-xs"></i>
                <span>{t('advancedOptions')}</span>
                <i class="fas fa-chevron-down text-[10px] transition-transform duration-150" x-bind:class="{'rotate-180': showAdvanced}"></i>
              </button>
            </div>

            <div class="flex items-center gap-2 sm:justify-end">
              <button
                type="button"
                x-on:click="clearAll()"
                class="h-9 px-3.5 rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
              >
                {t('clear')}
              </button>
              <button
                type="submit"
                class="flex-1 sm:flex-initial h-9 px-5 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                x-bind:disabled="loading"
              >
                <i class="fas text-xs" x-bind:class="loading ? 'fa-spinner fa-spin' : 'fa-arrow-right'"></i>
                <span x-text="loading ? processingText : convertText">{t('convert')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabbed Advanced Options Drawer */}
        <div
          x-cloak
          x-show="showAdvanced"
          {...{
            'x-transition:enter': 'transition ease-out duration-150',
            'x-transition:enter-start': 'opacity-0 -translate-y-1',
            'x-transition:enter-end': 'opacity-100 translate-y-0',
            'x-transition:leave': 'transition ease-in duration-100',
            'x-transition:leave-start': 'opacity-100 translate-y-0',
            'x-transition:leave-end': 'opacity-0 -translate-y-1'
          }}
          class="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden"
        >
          {/* Tab Headers */}
          <div class="flex items-center gap-1 px-3 pt-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/40 overflow-x-auto" role="tablist">
            <button
              type="button"
              role="tab"
              x-on:click="activeTab = 'rules'"
              x-bind:class="activeTab === 'rules'
                ? 'border-zinc-900 dark:border-zinc-100 text-zinc-900 dark:text-zinc-100 bg-white dark:bg-zinc-900'
                : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'"
              class="px-3 py-2 text-xs sm:text-sm font-medium border-b-2 rounded-t transition-colors whitespace-nowrap cursor-pointer"
            >
              {t('ruleSelection')}
            </button>
            <button
              type="button"
              role="tab"
              x-on:click="activeTab = 'custom'"
              x-bind:class="activeTab === 'custom'
                ? 'border-zinc-900 dark:border-zinc-100 text-zinc-900 dark:text-zinc-100 bg-white dark:bg-zinc-900'
                : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'"
              class="px-3 py-2 text-xs sm:text-sm font-medium border-b-2 rounded-t transition-colors whitespace-nowrap cursor-pointer"
            >
              {t('customRulesSection')}
            </button>
            <button
              type="button"
              role="tab"
              x-on:click="activeTab = 'baseConfig'"
              x-bind:class="activeTab === 'baseConfig'
                ? 'border-zinc-900 dark:border-zinc-100 text-zinc-900 dark:text-zinc-100 bg-white dark:bg-zinc-900'
                : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'"
              class="px-3 py-2 text-xs sm:text-sm font-medium border-b-2 rounded-t transition-colors whitespace-nowrap cursor-pointer"
            >
              {t('baseConfigSettings')}
            </button>
            <button
              type="button"
              role="tab"
              x-on:click="activeTab = 'general'"
              x-bind:class="activeTab === 'general'
                ? 'border-zinc-900 dark:border-zinc-100 text-zinc-900 dark:text-zinc-100 bg-white dark:bg-zinc-900'
                : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'"
              class="px-3 py-2 text-xs sm:text-sm font-medium border-b-2 rounded-t transition-colors whitespace-nowrap cursor-pointer"
            >
              {t('generalSettings')}
            </button>
          </div>

          <div class="p-4 sm:p-5">
            {/* Tab 1: Rule Selection */}
            <div x-show="activeTab === 'rules'">
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {UNIFIED_RULES.map((rule) => (
                  <label for={`rule-${rule.name}`} class="flex items-center gap-2.5 px-2.5 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 cursor-pointer transition-colors">
                    <input
                      id={`rule-${rule.name}`}
                      name={`selectedRules-${rule.name}`}
                      type="checkbox"
                      value={rule.name}
                      x-model="selectedRules"
                      x-on:change="selectedPredefinedRule = 'custom'"
                      class="w-3.5 h-3.5 text-primary-600 rounded border-zinc-300 dark:border-zinc-600 focus:ring-primary-500 dark:bg-zinc-800 cursor-pointer"
                    />
                    <span class="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 truncate">
                      {t(`outboundNames.${rule.name}`)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Tab 2: Custom Rules */}
            <div x-show="activeTab === 'custom'">
              <CustomRules t={t} />
            </div>

            {/* Tab 3: Base Config */}
            <div x-show="activeTab === 'baseConfig'">
              <div class="flex items-center justify-between mb-3">
                <select id="configType" name="configType" aria-label={t('baseConfigSettings')} x-model="configType" class="h-8 px-2.5 rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200 cursor-pointer">
                  <option value="singbox">SingBox (JSON)</option>
                  <option value="clash">Clash (YAML)</option>
                  <option value="surge">Surge (JSON/INI)</option>
                </select>
              </div>

              <ValidatedTextarea
                id="configEditor"
                name="configEditor"
                model="configEditor"
                rows={6}
                placeholder="Paste your custom config here..."
                variant="mono"
                textareaClass="text-base sm:text-xs"
                containerClass="mt-0"
                labelWrapperClass="flex items-center justify-end mb-1.5"
                labelActionsWrapperClass="flex gap-1.5"
                pasteLabel={t('paste')}
                clearLabel={t('clear')}
                validation={{
                  button: {
                    key: 'validate-config',
                    label: t('validateConfig'),
                    className:
                      'px-2.5 py-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center gap-1.5 cursor-pointer',
                    attrs: {
                      'x-on:click': 'validateBaseConfig()'
                    }
                  },
                  success: {
                    show: "configValidationState === 'success'",
                    textExpr: 'configValidationMessage'
                  },
                  error: {
                    show: "configValidationState === 'error'",
                    textExpr: 'configValidationMessage'
                  }
                }}
                inlineActionsWrapperClass="absolute bottom-2.5 right-2.5 flex gap-1.5"
                preserveLabelSpace={false}
              />

              <div class="flex justify-end gap-2 mt-3">
                <button
                  type="button"
                  x-on:click="clearBaseConfig()"
                  class="px-3 py-1.5 border border-zinc-200 dark:border-zinc-700 text-red-600 dark:text-red-400 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-xs font-medium cursor-pointer"
                >
                  {t('clearConfig')}
                </button>
                <button
                  type="button"
                  x-on:click="saveBaseConfig()"
                  x-bind:disabled="savingConfig"
                  class="px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 rounded-md transition-colors font-medium text-xs disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
                >
                  <i class="fas text-[11px]" x-bind:class="savingConfig ? 'fa-spinner fa-spin' : 'fa-save'"></i>
                  <span x-text="savingConfig ? savingConfigText : saveConfigText">{t('saveConfig')}</span>
                </button>
              </div>
            </div>

            {/* Tab 4: General Settings + UA + Subconverter */}
            <div x-show="activeTab === 'general'" class="divide-y divide-zinc-100 dark:divide-zinc-800">
              <label for="groupByCountry" class="flex items-center justify-between py-2.5 cursor-pointer">
                <span class="text-sm text-zinc-700 dark:text-zinc-300">{t('groupByCountry')}</span>
                <div class="relative inline-flex items-center">
                  <input id="groupByCountry" name="groupByCountry" type="checkbox" x-model="groupByCountry" class="sr-only peer" />
                  <div class="w-9 h-5 bg-zinc-200 dark:bg-zinc-700 rounded peer peer-focus:ring-2 peer-focus:ring-primary-500/40 peer-checked:bg-primary-600 dark:peer-checked:bg-primary-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:w-4 after:h-4 after:rounded-[3px] after:bg-white after:transition-transform peer-checked:after:translate-x-4"></div>
                </div>
              </label>

              <label for="includeAutoSelect" class="flex items-center justify-between py-2.5 cursor-pointer">
                <span class="text-sm text-zinc-700 dark:text-zinc-300">{t('includeAutoSelect')}</span>
                <div class="relative inline-flex items-center">
                  <input id="includeAutoSelect" name="includeAutoSelect" type="checkbox" x-model="includeAutoSelect" class="sr-only peer" />
                  <div class="w-9 h-5 bg-zinc-200 dark:bg-zinc-700 rounded peer peer-focus:ring-2 peer-focus:ring-primary-500/40 peer-checked:bg-primary-600 dark:peer-checked:bg-primary-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:w-4 after:h-4 after:rounded-[3px] after:bg-white after:transition-transform peer-checked:after:translate-x-4"></div>
                </div>
              </label>

              <div class="py-2.5">
                <label for="enableClashUI" class="flex items-center justify-between cursor-pointer">
                  <span class="text-sm text-zinc-700 dark:text-zinc-300">{t('enableClashUI')}</span>
                  <div class="relative inline-flex items-center">
                    <input id="enableClashUI" name="enableClashUI" type="checkbox" x-model="enableClashUI" class="sr-only peer" />
                    <div class="w-9 h-5 bg-zinc-200 dark:bg-zinc-700 rounded peer peer-focus:ring-2 peer-focus:ring-primary-500/40 peer-checked:bg-primary-600 dark:peer-checked:bg-primary-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:w-4 after:h-4 after:rounded-[3px] after:bg-white after:transition-transform peer-checked:after:translate-x-4"></div>
                  </div>
                </label>

                <div
                  x-show="enableClashUI"
                  class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/80"
                >
                  <div>
                    <label for="externalController" class="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">{t('externalController')}</label>
                    <input id="externalController" name="externalController" type="text" x-model="externalController" class="w-full px-3 py-1.5 text-base sm:text-xs font-mono rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950/60 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200" placeholder={t('externalControllerPlaceholder')} />
                  </div>
                  <div>
                    <label for="externalUiDownloadUrl" class="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">{t('externalUiDownloadUrl')}</label>
                    <input id="externalUiDownloadUrl" name="externalUiDownloadUrl" type="text" x-model="externalUiDownloadUrl" class="w-full px-3 py-1.5 text-base sm:text-xs font-mono rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950/60 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200" placeholder={t('externalUiDownloadUrlPlaceholder')} />
                  </div>
                </div>
              </div>

              <div class="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <label for="customUA" class="text-sm text-zinc-700 dark:text-zinc-300 sm:w-44 flex-shrink-0">{t('UASettings')}</label>
                <input
                  id="customUA"
                  name="customUA"
                  type="text"
                  x-model="customUA"
                  class="flex-1 px-3 py-1.5 text-base sm:text-xs font-mono rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950/60 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200"
                  placeholder="curl/7.74.0"
                />
              </div>

              <div class="pt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <label for="subconverterConfigUrl" class="text-sm text-zinc-700 dark:text-zinc-300 sm:w-44 flex-shrink-0">{t('subconverterConfigTitle')}</label>
                <div class="flex-1 flex gap-1.5 min-w-0">
                  <input
                    id="subconverterConfigUrl"
                    name="subconverterConfigUrl"
                    type="text"
                    readonly
                    x-bind:value="getSubconverterUrl()"
                    class="flex-1 min-w-0 px-3 py-1.5 text-xs font-mono rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950/60 text-zinc-600 dark:text-zinc-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    x-on:click="copySubconverterUrl()"
                    class="px-3 py-1.5 rounded-md border text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    x-bind:class="subconverterCopied
                      ? 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400'
                      : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'"
                  >
                    <i class="fas text-[11px]" x-bind:class="subconverterCopied ? 'fa-check' : 'fa-copy'"></i>
                    <span x-text={`subconverterCopied ? '${t('copiedSubconverterUrl')}' : '${t('copySubconverterUrl')}'`}></span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Results Section */}
      <div
        x-cloak
        x-show="generatedLinks"
        x-data="{ copied: null }"
        {...{
          'x-transition:enter': 'transition ease-out duration-200',
          'x-transition:enter-start': 'opacity-0 translate-y-2',
          'x-transition:enter-end': 'opacity-100 translate-y-0'
        }}
        class="mt-6"
      >
        <div class="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 mb-2 border-b border-zinc-100 dark:border-zinc-800">
            <h2 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <span>{t('subscriptionLinks')}</span>
            </h2>

            {/* Inline Shortening Controls */}
            <div class="flex items-center gap-1.5">
              <input
                id="customShortCode"
                name="customShortCode"
                type="text"
                x-model="customShortCode"
                x-show="!shortenedLinks"
                aria-label={t('customShortCode')}
                placeholder={`${t('customShortCode')} (${t('optional')})`}
                class="w-48 sm:w-52 h-8 px-2.5 rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950/60 text-base sm:text-xs font-mono text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200"
              />
              <button
                type="button"
                x-on:click="shortenedLinks ? shortenedLinks = null : shortenLinks()"
                x-bind:disabled="!shortenedLinks && shortening"
                class="h-8 px-3 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                x-bind:class="shortenedLinks
                  ? 'border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                  : 'bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900'"
              >
                <i
                  class="fas text-[11px]"
                  x-bind:class="shortenedLinks ? 'fa-expand-alt' : (shortening ? 'fa-spinner fa-spin' : 'fa-compress-alt')"
                ></i>
                <span x-text="shortenedLinks ? showFullLinksText : (shortening ? shorteningText : shortenLinksText)"></span>
              </button>
            </div>
          </div>

          <div class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
            {LINK_FIELDS.map((field) => (
              <div class="grid grid-cols-1 sm:grid-cols-[128px_1fr] items-center gap-1.5 sm:gap-3 py-2.5" key={field.key}>
                <label for={`link-${field.key}`} class="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {t(field.labelKey)}
                </label>
                <div class="flex gap-1.5 min-w-0">
                  <input
                    id={`link-${field.key}`}
                    name={`link-${field.key}`}
                    type="text"
                    readonly
                    x-bind:value={`shortenedLinks ? shortenedLinks?.${field.key} : generatedLinks?.${field.key}`}
                    class="flex-1 min-w-0 h-8 px-2.5 rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950/60 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200 font-mono text-xs"
                    x-bind:class="shortenedLinks ? 'text-primary-600 dark:text-primary-400 font-medium' : 'text-zinc-600 dark:text-zinc-400'"
                  />
                  <button
                    type="button"
                    x-on:click={`navigator.clipboard.writeText((shortenedLinks || generatedLinks)?.${field.key}); copied = '${field.key}'; setTimeout(() => copied = null, 2000)`}
                    class="h-8 px-2.5 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 rounded-md transition-colors flex items-center justify-center cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    x-bind:class={`copied === '${field.key}' ? 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400' : ''`}
                    aria-label={t(field.labelKey)}
                  >
                    <i class="fas text-xs" x-bind:class={`copied === '${field.key}' ? 'fa-check' : 'fa-copy'`}></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <script dangerouslySetInnerHTML={{ __html: scriptContent }} />
    </div>
  );
};
