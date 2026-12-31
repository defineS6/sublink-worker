/**
 * Clash Configuration
 * Base configuration template for Clash client
 */

import { GOOGLE_PLAY_DOMAIN_SUFFIXES, PIKPAK_DOMAIN_SUFFIXES } from './rules.js';

const DIRECT_DOH_SERVERS = [
	'https://120.53.53.53/dns-query',
	'https://223.5.5.5/dns-query'
];
const REMOTE_DOH_SERVERS = [
	'https://1.1.1.1/dns-query',
	'https://8.8.8.8/dns-query'
];

// 拆分为逐域名独立键，便于 BaseConfigBuilder.mergeDnsConfig 在用户覆写单个域名时精确替换
const FOREIGN_OVERRIDE_NAMESERVER_POLICY = Object.fromEntries(
	[...GOOGLE_PLAY_DOMAIN_SUFFIXES, ...PIKPAK_DOMAIN_SUFFIXES].map(domain => [`+.${domain}`, [...REMOTE_DOH_SERVERS]])
);

export const CLASH_CONFIG = {
	'port': 7890,
	'socks-port': 7891,
	'allow-lan': false,
	'mode': 'rule',
	'log-level': 'info',
	'geodata-mode': true,
	'geo-auto-update': true,
	'geodata-loader': 'standard',
	'geo-update-interval': 24,
	'geox-url': {
		'geoip': "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/geoip.dat",
		'geosite': "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/geosite.dat",
		'mmdb': "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/country.mmdb",
		'asn': "https://github.com/xishang0128/geoip/releases/download/latest/GeoLite2-ASN.mmdb"
	},
	'rule-providers': {
		// 将由代码自动生成
	},
	'dns': {
		'enable': true,
		// 默认关闭 IPv6 DNS 解析，防止纯 IPv4 节点或移动网络 IPv6 异常触发超时卡顿
		'ipv6': false,
		'respect-rules': true,
		'enhanced-mode': 'fake-ip',
		'nameserver': [...DIRECT_DOH_SERVERS],
		'proxy-server-nameserver': [...DIRECT_DOH_SERVERS],
		'nameserver-policy': {
			// 先于 geosite:cn,private 匹配，避免 Google CN / Play 及 PikPak 域名走国内 DNS 拿到国内 CDN 或污染 IP
			...FOREIGN_OVERRIDE_NAMESERVER_POLICY,
			'geosite:google': [...REMOTE_DOH_SERVERS],
			'geosite:cn,private': [...DIRECT_DOH_SERVERS],
			'geosite:geolocation-!cn': [...REMOTE_DOH_SERVERS]
		}
	},
	'proxies': [],
	'proxy-groups': []
};
