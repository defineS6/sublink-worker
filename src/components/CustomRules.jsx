/** @jsxRuntime automatic */
/** @jsxImportSource hono/jsx */

import { ValidatedTextarea } from './ValidatedTextarea.jsx';

export const CustomRules = (props) => {
    const { t } = props;

    return (
        <div x-data="customRulesData()">
            <div class="flex items-center justify-between mb-4 gap-3">
                <div class="inline-flex bg-zinc-100 dark:bg-zinc-800 rounded-md p-0.5 border border-zinc-200 dark:border-zinc-700">
                    <button
                        type="button" x-on:click="mode = 'form'"
                        x-bind:class="{'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-sm': mode === 'form', 'text-zinc-500 dark:text-zinc-400': mode !== 'form'}"
                        class="px-3 py-1 rounded text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                        <i class="fas fa-list text-[11px]"></i>
                        {t('customRulesForm')}
                    </button>
                    <button
                        type="button" x-on:click="mode = 'json'"
                        x-bind:class="{'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-sm': mode === 'json', 'text-zinc-500 dark:text-zinc-400': mode !== 'json'}"
                        class="px-3 py-1 rounded text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                        <i class="fas fa-code text-[11px]"></i>
                        {t('customRulesJSON')}
                    </button>
                </div>

                <div class="flex items-center gap-2" x-show="mode === 'form' && rules.length > 0">
                    <button type="button" x-on:click="addRule()" class="px-2.5 py-1 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white rounded text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer">
                        <i class="fas fa-plus text-[11px]"></i>
                        {t('addCustomRule')}
                    </button>
                    <button type="button" x-on:click="clearAll()" x-show="rules.length > 0" class="px-2.5 py-1 border border-zinc-200 dark:border-zinc-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer">
                        <i class="fas fa-trash text-[11px]"></i>
                        {t('clearAll')}
                    </button>
                </div>
            </div>

    {/* Form Mode */ }
    <div x-show="mode === 'form'">
        <template x-if="rules.length === 0">
            <div class="flex flex-col sm:flex-row items-center justify-between gap-3 py-5 px-4 bg-zinc-50/70 dark:bg-zinc-950/40 rounded-md border border-dashed border-zinc-200 dark:border-zinc-800">
                <p class="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">{t('noCustomRulesForm')}</p>
                <button type="button" x-on:click="addRule()" class="px-3 py-1.5 border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-md transition-colors text-xs font-medium cursor-pointer whitespace-nowrap">
                    + {t('addCustomRule')}
                </button>
            </div>
        </template>

    <div class="space-y-3">
        <template x-for="(rule, index) in rules" x-bind:key="index">
        <div
          x-data="{ show: false }"
          x-init="$nextTick(() => show = true)"
          x-show="show"
          class="bg-zinc-50/70 dark:bg-zinc-950/40 rounded-md p-3.5 border border-zinc-200 dark:border-zinc-800 transition-colors"
          {...{
            'x-transition:enter': 'transition ease-out duration-200',
            'x-transition:enter-start': 'opacity-0 -translate-y-1',
            'x-transition:enter-end': 'opacity-100 translate-y-0',
            'x-transition:leave': 'transition ease-in duration-150',
            'x-transition:leave-start': 'opacity-100 translate-y-0',
            'x-transition:leave-end': 'opacity-0 -translate-y-1',
            'x-on:custom-rules-clear.window': 'show = false'
          }}
        >
            <div class="flex justify-between items-center mb-3 pb-2 border-b border-zinc-200 dark:border-zinc-800">
                <h3 class="text-xs font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    <span class="w-5 h-5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center font-mono text-[11px]" x-text="index + 1"></span>
                    {t('customRule')}
                </h3>
                <button
                  type="button"
                  x-on:click="show = false; setTimeout(() => removeRule(index), 150)"
                  class="text-zinc-400 hover:text-red-600 dark:hover:text-red-400 transition-colors p-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20 cursor-pointer"
                  aria-label={t('removeCustomRule')}
                >
                <i class="fas fa-trash-alt text-xs"></i>
            </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Rule Name */}
            <div class="col-span-1 md:col-span-2">
                <label class="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    {t('customRuleOutboundName')}
                </label>
                <input
                    type="text"
                    x-model="rule.name"
                    class="w-full px-3 py-1.5 text-sm rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200"
                    placeholder="e.g., MyRule"
                />
            </div>

            {/* Domain Suffix */}
            <div>
                <label class="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    {t('customRuleDomainSuffix')}
                </label>
                <input
                    type="text"
                    x-model="rule.domain_suffix"
                    class="w-full px-3 py-1.5 text-sm font-mono rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200"
                    placeholder={t('customRuleDomainSuffixPlaceholder')}
                />
            </div>

            {/* Domain Keyword */}
            <div>
                <label class="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    {t('customRuleDomainKeyword')}
                </label>
                <input
                    type="text"
                    x-model="rule.domain_keyword"
                    class="w-full px-3 py-1.5 text-sm font-mono rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200"
                    placeholder={t('customRuleDomainKeywordPlaceholder')}
                />
            </div>

            {/* SRC IP CIDR */}
            <div>
                <label class="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1 flex items-center gap-1">
                    {t('customRuleSrcIPCIDR')}
                    <i class="fas fa-info-circle text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-help" title={t('customRuleSrcIPCIDRTooltip')}></i>
                </label>
                <input
                    type="text"
                    x-model="rule.src_ip_cidr"
                    class="w-full px-3 py-1.5 text-sm font-mono rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200"
                    placeholder={t('customRuleSrcIPCIDRPlaceholder')}
                />
            </div>

            {/* IP CIDR */}
            <div>
                <label class="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    {t('customRuleIPCIDR')}
                </label>
                <input
                    type="text"
                    x-model="rule.ip_cidr"
                    class="w-full px-3 py-1.5 text-sm font-mono rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200"
                    placeholder={t('customRuleIPCIDRPlaceholder')}
                />
            </div>

            {/* Protocol */}
            <div>
                <label class="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1 flex items-center gap-1">
                    {t('customRuleProtocol')}
                    <i class="fas fa-info-circle text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-help" title={t('customRuleProtocolTooltip')}></i>
                </label>
                <input
                    type="text"
                    x-model="rule.protocol"
                    class="w-full px-3 py-1.5 text-sm font-mono rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200"
                    placeholder={t('customRuleProtocolPlaceholder')}
                />
            </div>

            {/* Geo-Site */}
            <div>
                <label class="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1 flex items-center gap-1">
                    {t('customRuleGeoSite')}
                    <i class="fas fa-info-circle text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-help" title={t('customRuleGeoSiteTooltip')}></i>
                </label>
                <input
                    type="text"
                    x-model="rule.site"
                    class="w-full px-3 py-1.5 text-sm font-mono rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200"
                    placeholder={t('customRuleGeoSitePlaceholder')}
                />
            </div>

            {/* Geo-IP */}
            <div>
                <label class="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1 flex items-center gap-1">
                    {t('customRuleGeoIP')}
                    <i class="fas fa-info-circle text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-help" title={t('customRuleGeoIPTooltip')}></i>
                </label>
                <input
                    type="text"
                    x-model="rule.ip"
                    class="w-full px-3 py-1.5 text-sm font-mono rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-200"
                    placeholder={t('customRuleGeoIPPlaceholder')}
                />
            </div>
        </div>
    </div>
          </template>
        </div>
      </div>

    {/* JSON Mode */ }
    <div x-show="mode === 'json'">
        <ValidatedTextarea
          id="customRulesJson"
          name="customRulesJson"
          model="jsonContent"
          placeholder='[{"name": "MyRule", "src_ip_cidr": "192.168.1.13/32", "domain_suffix": "example.com", "outbound": "Proxy"}]'
          variant="mono"
          textareaClass="min-h-[14rem]"
          containerClass=""
          labelWrapperClass="flex items-center justify-end mb-1.5"
          labelActionsWrapperClass="flex gap-1.5"
          inlineActionsWrapperClass="absolute bottom-2.5 right-2.5 flex gap-1.5"
          preserveLabelSpace={false}
          pasteLabel={t('paste')}
          clearLabel={t('clear')}
          validation={{
            button: {
              key: 'validate-json',
              label: t('validateJSON'),
              attrs: { 'x-on:click': 'validateJson()' }
            },
            error: {
              show: 'jsonError',
              textExpr: 'jsonError'
            },
            success: {
              show: 'jsonValid',
              text: t('allJSONValid')
            }
          }}
        />
      </div>

    {/* Hidden input to store the final JSON for form submission */ }
    <input type="hidden" name="customRules" x-bind:value="JSON.stringify(rules)" />

        <script dangerouslySetInnerHTML={{
            __html: `
        function customRulesData() {
          return {
            mode: 'form',
            rules: [],
            jsonContent: '[]',
            jsonError: null,
            jsonValid: false,
            
            init() {
              // 从 localStorage 恢复上次保存的自定义规则，避免刷新页面丢失
              try {
                const savedRules = localStorage.getItem('customRules');
                if (savedRules) {
                  const parsed = JSON.parse(savedRules);
                  if (Array.isArray(parsed)) {
                    this.rules = parsed;
                    this.jsonContent = JSON.stringify(parsed, null, 2);
                  }
                }
              } catch (e) {
                // 忽略损坏或不可用的本地存储数据
              }

              // Watch for changes in rules to update JSON content and persist
              this.$watch('rules', (value) => {
                if (this.mode === 'form') {
                  this.jsonContent = JSON.stringify(value, null, 2);
                }
                try {
                  if (Array.isArray(value) && value.length > 0) {
                    localStorage.setItem('customRules', JSON.stringify(value));
                  } else {
                    localStorage.removeItem('customRules');
                  }
                } catch (e) {
                  // 忽略存储配额或禁用异常
                }
              });

              // Watch for changes in JSON content to update rules
              this.$watch('jsonContent', (value) => {
                if (this.mode === 'json') {
                  try {
                    const parsed = JSON.parse(value);
                    if (Array.isArray(parsed)) {
                      this.rules = parsed;
                      this.jsonError = null;
                      this.jsonValid = true;
                      setTimeout(() => this.jsonValid = false, 3000);
                    } else {
                      this.jsonError = '${t('mustBeArray')}';
                    }
                  } catch (e) {
                    this.jsonError = e.message;
                  }
                }
              });

              // Listen for custom event to restore rules from URL parsing
              window.addEventListener('restore-custom-rules', (event) => {
                if (event.detail && Array.isArray(event.detail.rules)) {
                  this.rules = event.detail.rules;
                  this.jsonContent = JSON.stringify(event.detail.rules, null, 2);
                  this.mode = 'json'; // Switch to JSON mode to show imported rules
                }
              });
            },
            
            addRule() {
              this.rules.push({
                name: '',
                domain_suffix: '',
                domain_keyword: '',
                src_ip_cidr: '',
                ip_cidr: '',
                protocol: '',
                site: '',
                ip: '',
                outbound: '' // Will be set to name by default in backend or needs explicit field? 
                             // In original logic, outbound name IS the rule name for custom rules.
              });
            },
            
            removeRule(index) {
              this.rules.splice(index, 1);
            },
            
            clearAll() {
              if (!confirm('${t('confirmClearAllRules')}')) {
                return;
              }
              
              this.$dispatch('custom-rules-clear');
              setTimeout(() => {
                this.rules = [];
                this.jsonContent = '[]';
                try {
                  localStorage.removeItem('customRules');
                } catch (e) {
                  // 忽略存储禁用异常
                }
              }, 200);
            },
            
            validateJson() {
              try {
                const parsed = JSON.parse(this.jsonContent);
                if (Array.isArray(parsed)) {
                  this.rules = parsed;
                  this.jsonError = null;
                  this.jsonValid = true;
                  setTimeout(() => this.jsonValid = false, 3000);
                } else {
                  this.jsonError = '${t('mustBeArray')}';
                }
              } catch (e) {
                this.jsonError = e.message;
              }
            }
          }
        }
      `}} />
    </div>
  );
};
