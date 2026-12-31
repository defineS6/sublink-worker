import { describe, it, expect } from 'vitest';
import yaml from 'js-yaml';
import { createTranslator } from '../src/i18n/index.js';
import { ClashConfigBuilder } from '../src/builders/ClashConfigBuilder.js';
import { GOOGLE_PLAY_DOMAIN_SUFFIXES, PIKPAK_DOMAIN_SUFFIXES } from '../src/config/index.js';
import { sanitizeClashProxyGroups } from '../src/builders/helpers/clashConfigUtils.js';

// Create translator for tests
const t = createTranslator('zh-CN');

describe('Clash Builder Tests', () => {
  it('should clean up proxy-groups and remove non-existent proxies', async () => {
    const input = `
proxies:
  - name: Valid-SS
    type: ss
    server: example.com
    port: 443
    cipher: aes-128-gcm
    password: test
proxy-groups:
  - name: 自定义选择
    type: select
    proxies:
      - DIRECT
      - REJECT
      - Valid-SS
      - NotExist
    `;

    const builder = new ClashConfigBuilder(input, 'minimal', [], null, 'zh-CN', 'test-agent');
    const yamlText = await builder.build();
    const built = yaml.load(yamlText);

    const grp = (built['proxy-groups'] || []).find(g => g && g.name === '自定义选择');
    expect(grp).toBeDefined();

    const expected = ['DIRECT', 'REJECT', 'Valid-SS'];
    const actual = grp.proxies || [];

    expect(actual).toEqual(expected);
  });

  it('should reference user-defined proxy-providers in generated proxy-groups', async () => {
    const input = `
proxy-providers:
  my-provider:
    type: http
    url: https://example.com/sub
    path: ./my.yaml
    interval: 3600

proxies:
  - name: local
    type: ss
    server: 127.0.0.1
    port: 1080
    cipher: aes-256-gcm
    password: test
`;

    const builder = new ClashConfigBuilder(input, 'minimal', [], null, 'zh-CN', 'test-agent');
    const yamlText = await builder.build();
    const built = yaml.load(yamlText);

    const nodeSelect = (built['proxy-groups'] || []).find(g => g && g.name === '🚀 节点选择');
    expect(nodeSelect).toBeDefined();
    expect(nodeSelect.use).toContain('my-provider');
  });

  it('sanitizeClashProxyGroups should not remove provider node references when group uses providers', () => {
    const config = {
      proxies: [],
      'proxy-groups': [
        {
          name: 'Custom Group',
          type: 'select',
          use: ['my-provider'],
          proxies: ['node-from-provider']
        }
      ]
    };

    sanitizeClashProxyGroups(config);

    const grp = (config['proxy-groups'] || [])[0];
    expect(grp).toBeDefined();
    expect(grp.proxies).toContain('node-from-provider');
  });

  it('should default Private and Location:CN groups to DIRECT', async () => {
    const input = `
ss://YWVzLTEyOC1nY206dGVzdA@example.com:443#HK-Node-1
ss://YWVzLTEyOC1nY206dGVzdA@example.com:444#US-Node-1
    `;

    const builder = new ClashConfigBuilder(input, 'minimal', [], null, 'zh-CN', 'test-agent');
    const yamlText = await builder.build();
    const built = yaml.load(yamlText);

    const privateName = t('outboundNames.Private');
    const cnName = t('outboundNames.Location:CN');

    const privateGroup = (built['proxy-groups'] || []).find(g => g && g.name === privateName);
    const cnGroup = (built['proxy-groups'] || []).find(g => g && g.name === cnName);

    expect(privateGroup).toBeDefined();
    expect(cnGroup).toBeDefined();

    // DIRECT should be the first option (default selected)
    expect(privateGroup.proxies[0]).toBe('DIRECT');
    expect(cnGroup.proxies[0]).toBe('DIRECT');

    // Other groups should NOT default to DIRECT
    const fallbackName = t('outboundNames.Fall Back');
    const fallbackGroup = (built['proxy-groups'] || []).find(g => g && g.name === fallbackName);
    expect(fallbackGroup).toBeDefined();
    expect(fallbackGroup.proxies[0]).not.toBe('DIRECT');
  });

  it('should disable dns ipv6, prioritize Google Play DNS policy before cn, and emit Play routes before geolocation-cn', async () => {
    const input = `
ss://YWVzLTEyOC1nY206dGVzdA@example.com:443#US-Node-1
    `;

    const builder = new ClashConfigBuilder(input, 'balanced', [], null, 'zh-CN', 'ClashMetaForAndroid/2.11');
    const yamlText = await builder.build();
    const built = yaml.load(yamlText);

    expect(built.dns.ipv6).toBe(false);
    expect(built.dns.nameserver).toEqual([
      'https://120.53.53.53/dns-query',
      'https://223.5.5.5/dns-query'
    ]);
    expect(built.dns['proxy-server-nameserver']).toEqual([
      'https://120.53.53.53/dns-query',
      'https://223.5.5.5/dns-query'
    ]);

    const policyKeys = Object.keys(built.dns['nameserver-policy']);
    const cnPolicyIdx = policyKeys.indexOf('geosite:cn,private');
    const googleGeositeIdx = policyKeys.indexOf('geosite:google');

    expect(cnPolicyIdx).toBeGreaterThanOrEqual(0);
    expect(googleGeositeIdx).toBeGreaterThanOrEqual(0);
    expect(googleGeositeIdx).toBeLessThan(cnPolicyIdx);

    GOOGLE_PLAY_DOMAIN_SUFFIXES.forEach(domain => {
      const key = `+.${domain}`;
      const idx = policyKeys.indexOf(key);
      expect(idx).toBeGreaterThanOrEqual(0);
      expect(idx).toBeLessThan(cnPolicyIdx);
      expect(built.dns['nameserver-policy'][key]).toEqual([
        'https://1.1.1.1/dns-query',
        'https://8.8.8.8/dns-query'
      ]);
    });
    expect(built.dns['nameserver-policy']['geosite:geolocation-!cn']).toEqual([
      'https://1.1.1.1/dns-query',
      'https://8.8.8.8/dns-query'
    ]);

    const googleName = t('outboundNames.Google');
    const cnName = t('outboundNames.Location:CN');
    const googleSuffixIdx = built.rules.indexOf(`DOMAIN-SUFFIX,googleapis.cn,${googleName}`);
    const playCdnSuffixIdx = built.rules.indexOf(`DOMAIN-SUFFIX,xn--ngstr-lra8j.com,${googleName}`);
    const cnRuleSetIdx = built.rules.indexOf(`RULE-SET,geolocation-cn,${cnName}`);

    expect(googleSuffixIdx).toBeGreaterThanOrEqual(0);
    expect(playCdnSuffixIdx).toBeGreaterThanOrEqual(0);
    expect(cnRuleSetIdx).toBeGreaterThanOrEqual(0);
    expect(googleSuffixIdx).toBeLessThan(cnRuleSetIdx);
    expect(playCdnSuffixIdx).toBeLessThan(cnRuleSetIdx);

    const nonChinaName = t('outboundNames.Non-China');
    PIKPAK_DOMAIN_SUFFIXES.forEach(domain => {
      const key = `+.${domain}`;
      const idx = policyKeys.indexOf(key);
      expect(idx).toBeGreaterThanOrEqual(0);
      expect(idx).toBeLessThan(cnPolicyIdx);
      expect(built.dns['nameserver-policy'][key]).toEqual([
        'https://1.1.1.1/dns-query',
        'https://8.8.8.8/dns-query'
      ]);
      const routeIdx = built.rules.indexOf(`DOMAIN-SUFFIX,${domain},${nonChinaName}`);
      expect(routeIdx).toBeGreaterThanOrEqual(0);
      expect(routeIdx).toBeLessThan(cnRuleSetIdx);
    });
  });

  it('should route Google Play domains to Non-China or Node Select when Google is unselected in minimal/custom rules', async () => {
    const input = `
ss://YWVzLTEyOC1nY206dGVzdA@example.com:443#US-Node-1
    `;
    const nonChinaName = t('outboundNames.Non-China');
    const nodeSelectName = t('outboundNames.Node Select');
    const cnName = t('outboundNames.Location:CN');

    const minimalBuilder = new ClashConfigBuilder(input, 'minimal', [], null, 'zh-CN', 'ClashMetaForAndroid/2.11');
    const minimalBuilt = yaml.load(await minimalBuilder.build());
    const minPlayIdx = minimalBuilt.rules.indexOf(`DOMAIN-SUFFIX,googleapis.cn,${nonChinaName}`);
    const minCnIdx = minimalBuilt.rules.indexOf(`RULE-SET,geolocation-cn,${cnName}`);
    expect(minPlayIdx).toBeGreaterThanOrEqual(0);
    expect(minCnIdx).toBeGreaterThanOrEqual(0);
    expect(minPlayIdx).toBeLessThan(minCnIdx);

    const cnOnlyBuilder = new ClashConfigBuilder(input, ['Location:CN'], [], null, 'zh-CN', 'ClashMetaForAndroid/2.11');
    const cnOnlyBuilt = yaml.load(await cnOnlyBuilder.build());
    const cnOnlyPlayIdx = cnOnlyBuilt.rules.indexOf(`DOMAIN-SUFFIX,googleapis.cn,${nodeSelectName}`);
    const cnOnlyCnIdx = cnOnlyBuilt.rules.indexOf(`RULE-SET,geolocation-cn,${cnName}`);
    expect(cnOnlyPlayIdx).toBeGreaterThanOrEqual(0);
    expect(cnOnlyCnIdx).toBeGreaterThanOrEqual(0);
    expect(cnOnlyPlayIdx).toBeLessThan(cnOnlyCnIdx);

    const minPikpakIdx = minimalBuilt.rules.indexOf(`DOMAIN-SUFFIX,mypikpak.com,${nonChinaName}`);
    expect(minPikpakIdx).toBeGreaterThanOrEqual(0);
    expect(minPikpakIdx).toBeLessThan(minCnIdx);

    const cnOnlyPikpakIdx = cnOnlyBuilt.rules.indexOf(`DOMAIN-SUFFIX,mypikpak.com,${nodeSelectName}`);
    expect(cnOnlyPikpakIdx).toBeGreaterThanOrEqual(0);
    expect(cnOnlyPikpakIdx).toBeLessThan(cnOnlyCnIdx);
  });

  it('should allow user Clash YAML overrides on dns.ipv6 and individual nameserver-policy keys', async () => {
    const input = `
proxies:
  - name: Node-A
    type: ss
    server: a.example.com
    port: 443
    cipher: aes-128-gcm
    password: test
dns:
  ipv6: true
  nameserver-policy:
    '+.googleapis.cn':
      - https://9.9.9.9/dns-query
    `;

    const builder = new ClashConfigBuilder(input, 'balanced', [], null, 'zh-CN', 'ClashMetaForAndroid/2.11');
    const built = yaml.load(await builder.build());

    expect(built.dns.ipv6).toBe(true);
    expect(built.dns['nameserver-policy']['+.googleapis.cn']).toEqual(['https://9.9.9.9/dns-query']);
    expect(built.dns['nameserver-policy']['+.xn--ngstr-lra8j.com']).toEqual([
      'https://1.1.1.1/dns-query',
      'https://8.8.8.8/dns-query'
    ]);
  });
});
