window.__ModuleLoader__.load({ id: 'dsh-industry-research', factory(require) {
const module = { exports: {} };
const exports = module.exports;

Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
//#region \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
		key = keys[i];
		if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: ((k) => from[k]).bind(null, key),
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
//#endregion
let react = require("react");
react = __toESM(react, 1);
//#region src/client/index.js
/**
* Browser half of dsh-industry-research: custom `tool.call.toolview` cards
* for the five research tools. The cards read the durable presentation
* metadata persisted on `tool/result.meta`; they never fold session events or
* read the workspace directly. This file is built into the lazy-CJS factory
* that DSH's client module system loads from `./client`.
*/
const h = react.createElement;
const NS = "industry-research";
const inject = ["slots", "locale"];
const zh = {
	"title.map": "产业链图",
	"title.track": "政策与动态",
	"title.source": "来源登记",
	"title.company": "公司速览",
	"title.report": "行业研究报告",
	"phase.preparing": "准备中",
	"phase.running": "运行中",
	"phase.done": "完成",
	"phase.error": "失败",
	"action.open": "打开",
	"action.openMap": "打开产业链图",
	"action.openSvg": "打开 SVG",
	"action.openReport": "打开报告",
	"action.openManifest": "打开 manifest",
	"action.openCard": "打开公司卡",
	"label.industry": "行业",
	"label.nodes": "节点",
	"label.edges": "边",
	"label.gaps": "缺口",
	"label.bottlenecks": "瓶颈",
	"label.added": "新增",
	"label.total": "总计",
	"label.duplicates": "去重",
	"label.blocked": "拦截",
	"label.tooOld": "过早",
	"label.searchTruncated": "检索被截断",
	"label.metrics": "指标",
	"label.claims": "claims",
	"label.evidence": "证据",
	"label.engine": "引擎",
	"label.verdicts": "核查结论",
	"label.verified": "已验证",
	"label.unverified": "未核查",
	"label.contradicted": "矛盾",
	"label.seal": "sealHash",
	"label.review": "确定性审阅",
	"label.perspectives": "正反方",
	"label.mode": "模式",
	"label.failures": "失败",
	"label.degraded": "降级",
	"label.sourceRef": "来源引用",
	"label.kind": "类型",
	"label.origin": "来源",
	"label.finalUrl": "最终 URL",
	"label.sha256": "SHA-256",
	"label.bytes": "字节",
	"label.snapshot": "快照",
	"label.truncated": "已截断",
	"label.note": "说明",
	"label.ticker": "代码",
	"label.status": "状态",
	"label.asOf": "截至",
	"label.generatedAt": "生成时间",
	"label.machineCheck": "机器检查",
	"label.updated": "已更新",
	"label.notUpdated": "未更新",
	"label.noChain": "尚无产业链图",
	"label.noGaps": "无缺口",
	"label.noMetrics": "无指标",
	"label.skipped": "跳过",
	"label.job": "job",
	"label.background": "后台",
	"label.reportDir": "报告目录",
	"label.researchOnly": "仅供研究，不构成投资建议",
	"label.sources": "来源",
	"label.figures": "数字候选",
	"label.webSources": "公开源",
	"label.modeSequential": "顺序",
	"label.modeParallel": "并行",
	"label.pending": "待补",
	"label.recorded": "已落盘"
};
const en = {
	"title.map": "Industry chain",
	"title.track": "Policy & news",
	"title.source": "Source registration",
	"title.company": "Company card",
	"title.report": "Industry report",
	"phase.preparing": "Preparing",
	"phase.running": "Running",
	"phase.done": "Done",
	"phase.error": "Failed",
	"action.open": "Open",
	"action.openMap": "Open chain map",
	"action.openSvg": "Open SVG",
	"action.openReport": "Open report",
	"action.openManifest": "Open manifest",
	"action.openCard": "Open company card",
	"label.industry": "Industry",
	"label.nodes": "Nodes",
	"label.edges": "Edges",
	"label.gaps": "Gaps",
	"label.bottlenecks": "Bottlenecks",
	"label.added": "Added",
	"label.total": "Total",
	"label.duplicates": "Duplicates",
	"label.blocked": "Blocked",
	"label.tooOld": "Too old",
	"label.searchTruncated": "Search truncated",
	"label.metrics": "Metrics",
	"label.claims": "Claims",
	"label.evidence": "Evidence",
	"label.engine": "Engine",
	"label.verdicts": "Verdicts",
	"label.verified": "Verified",
	"label.unverified": "Unverified",
	"label.contradicted": "Contradicted",
	"label.seal": "sealHash",
	"label.review": "Deterministic review",
	"label.perspectives": "Perspectives",
	"label.mode": "Mode",
	"label.failures": "Failures",
	"label.degraded": "Degraded",
	"label.sourceRef": "Source ref",
	"label.kind": "Kind",
	"label.origin": "Origin",
	"label.finalUrl": "Final URL",
	"label.sha256": "SHA-256",
	"label.bytes": "Bytes",
	"label.snapshot": "Snapshot",
	"label.truncated": "Truncated",
	"label.note": "Note",
	"label.ticker": "Ticker",
	"label.status": "Status",
	"label.asOf": "As of",
	"label.generatedAt": "Generated",
	"label.machineCheck": "Machine check",
	"label.updated": "Updated",
	"label.notUpdated": "Not updated",
	"label.noChain": "No chain map yet",
	"label.noGaps": "No gaps",
	"label.noMetrics": "No metrics",
	"label.skipped": "Skipped",
	"label.job": "job",
	"label.background": "Background",
	"label.reportDir": "Report directory",
	"label.researchOnly": "Research only — not investment advice",
	"label.sources": "Sources",
	"label.figures": "Figure candidates",
	"label.webSources": "Web sources",
	"label.modeSequential": "Sequential",
	"label.modeParallel": "Parallel",
	"label.pending": "Pending",
	"label.recorded": "Recorded"
};
const COLORS = {
	text: "var(--dsw-alias-label-primary, #1f2328)",
	secondary: "var(--dsw-alias-label-secondary, #6b7280)",
	caption: "var(--dsw-alias-label-tertiary, #8b949e)",
	border: "var(--dsw-alias-border-l2, #d0d7de)",
	borderStrong: "var(--dsw-alias-border-l3, #afb8c1)",
	bg: "var(--dsw-alias-bg-base, transparent)",
	layer: "var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.08))",
	layer3: "var(--dsw-alias-bg-layer-3, rgba(127, 127, 127, 0.14))",
	warn: "var(--dsw-alias-state-warn-label, #9a6700)",
	danger: "var(--dsw-alias-state-error-primary, #cf222e)",
	ok: "var(--dsw-alias-state-success-primary, #1a7f37)"
};
const S = {
	card: {
		border: `0.5px solid ${COLORS.border}`,
		borderRadius: 10,
		background: COLORS.bg,
		color: COLORS.text,
		fontSize: 12.5,
		lineHeight: 1.5,
		overflow: "hidden"
	},
	header: {
		display: "flex",
		alignItems: "center",
		gap: 8,
		padding: "7px 10px",
		cursor: "pointer",
		userSelect: "none",
		background: COLORS.layer
	},
	title: {
		fontWeight: 600,
		color: COLORS.text,
		whiteSpace: "nowrap"
	},
	summary: {
		color: COLORS.secondary,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
		flex: 1,
		minWidth: 0
	},
	body: {
		padding: "9px 10px",
		borderTop: `0.5px solid ${COLORS.border}`,
		display: "grid",
		gap: 8
	},
	row: {
		display: "flex",
		flexWrap: "wrap",
		gap: 6,
		alignItems: "center"
	},
	chip: {
		border: `0.5px solid ${COLORS.border}`,
		borderRadius: 999,
		padding: "1px 7px",
		color: COLORS.secondary,
		background: COLORS.layer
	},
	chipWarn: {
		border: `0.5px solid ${COLORS.borderStrong}`,
		borderRadius: 999,
		padding: "1px 7px",
		color: COLORS.warn,
		background: COLORS.layer
	},
	chipErr: {
		border: `0.5px solid ${COLORS.borderStrong}`,
		borderRadius: 999,
		padding: "1px 7px",
		color: COLORS.danger,
		background: COLORS.layer
	},
	button: {
		border: `0.5px solid ${COLORS.borderStrong}`,
		borderRadius: 6,
		padding: "2px 8px",
		background: COLORS.layer,
		color: COLORS.text,
		cursor: "pointer",
		font: "inherit"
	},
	code: {
		fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
		fontSize: 11.5,
		color: COLORS.secondary,
		overflowWrap: "anywhere"
	},
	list: {
		margin: 0,
		paddingLeft: 16,
		display: "grid",
		gap: 2,
		color: COLORS.secondary
	},
	sectionTitle: {
		fontWeight: 600,
		color: COLORS.text,
		marginTop: 2
	},
	grid: {
		display: "grid",
		gridTemplateColumns: "minmax(0, 1fr) auto",
		gap: "2px 10px",
		color: COLORS.secondary
	},
	pre: {
		margin: 0,
		whiteSpace: "pre-wrap",
		overflowWrap: "anywhere",
		color: COLORS.secondary,
		font: "inherit"
	},
	small: {
		color: COLORS.caption,
		fontSize: 11.5
	},
	graphWrap: {
		overflowX: "auto",
		border: `0.5px solid ${COLORS.border}`,
		borderRadius: 8,
		padding: 4,
		background: COLORS.bg
	}
};
function textBlocks(block) {
	if (!block || !Array.isArray(block.content)) return "";
	return block.content.filter((item) => item && item.type === "text" && typeof item.text === "string").map((item) => item.text).join("\n");
}
function titleKey(toolName) {
	switch (toolName) {
		case "industry_map": return "title.map";
		case "industry_track": return "title.track";
		case "industry_source": return "title.source";
		case "company_scan": return "title.company";
		case "industry_report": return "title.report";
		default: return "title.map";
	}
}
function phaseKey(phase, block) {
	if (phase === "preparing") return "phase.preparing";
	if (phase === "start") return "phase.running";
	return block && block.isError ? "phase.error" : "phase.done";
}
function summaryFor(meta, t) {
	if (!meta || typeof meta !== "object") return "";
	switch (meta.kind) {
		case "industry-map": return `${meta.industry} · ${meta.nodes.length} ${t("label.nodes")} · ${meta.edges.length} ${t("label.edges")} · ${meta.gaps.length} ${t("label.gaps")}`;
		case "industry-track":
			if (meta.background) return `${meta.industry} · ${t("label.background")} ${meta.background.jobId}`;
			return `${meta.industry} · ${t("label.added")} ${meta.addedCount} / ${t("label.total")} ${meta.total}`;
		case "company-scan": return `${meta.name}${meta.ticker ? ` (${meta.ticker})` : ""} · ${meta.metrics.length} ${t("label.metrics")} · ${meta.gapCount} ${t("label.gaps")}`;
		case "company-scan-batch": return `${meta.results.length} ${t("label.recorded")} · ${meta.failures.length} ${t("label.failures")} · ${meta.mode === "parallel" ? t("label.modeParallel") : t("label.modeSequential")}`;
		case "industry-report": return `${meta.engine} · ${meta.claims} ${t("label.claims")} · ${meta.evidence} ${t("label.evidence")}`;
		case "industry-source": return `${meta.sourceRef} · ${meta.kind} · ${meta.bytes} ${t("label.bytes")}`;
		default: return "";
	}
}
function OpenButton({ path, label, openFile }) {
	if (!path || typeof openFile !== "function") return null;
	return h("button", {
		type: "button",
		style: S.button,
		onClick: (event) => {
			event.stopPropagation();
			openFile(path);
		}
	}, label);
}
function Chips({ items, tone }) {
	if (!items || items.length === 0) return null;
	return h("div", { style: S.row }, items.map((item, index) => h("span", {
		key: index,
		style: tone === "error" ? S.chipErr : tone === "warn" ? S.chipWarn : S.chip
	}, item)));
}
function MapGraph({ meta, t }) {
	const tierColumns = [
		"upstream",
		"midstream",
		"downstream"
	];
	const byTier = new Map(tierColumns.map((tier) => [tier, []]));
	for (const node of meta.nodes) {
		if (!byTier.has(node.tier)) byTier.set(node.tier, []);
		byTier.get(node.tier).push(node);
	}
	const maxPerTier = Math.max(1, ...tierColumns.map((tier) => byTier.get(tier).length));
	const width = 500;
	const height = Math.max(120, maxPerTier * 52 + 44);
	const xOf = {
		upstream: 84,
		midstream: 250,
		downstream: 416
	};
	const positions = /* @__PURE__ */ new Map();
	for (const tier of tierColumns) byTier.get(tier).forEach((node, index) => {
		positions.set(node.id, {
			x: xOf[tier] ?? 250,
			y: 58 + index * 52,
			tier
		});
	});
	const bottlenecks = new Set((meta.bottlenecks || []).map((item) => item.id));
	const tierLabels = {
		upstream: t("label.industry"),
		midstream: t("label.industry"),
		downstream: t("label.industry")
	};
	const tierNames = {
		upstream: "↑",
		midstream: "●",
		downstream: "↓"
	};
	const nodes = [];
	for (const [id, pos] of positions) {
		const node = meta.nodes.find((item) => item.id === id);
		if (!node) continue;
		const isBottleneck = bottlenecks.has(id);
		const label = node.name.length > 14 ? `${node.name.slice(0, 13)}…` : node.name;
		nodes.push(h("g", { key: id }, h("title", null, `${node.name}${node.status ? ` · ${node.status}` : ""}`), h("rect", {
			x: pos.x - 66,
			y: pos.y - 17,
			width: 132,
			height: 34,
			rx: 8,
			style: {
				fill: isBottleneck ? "var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.16))" : "var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.08))",
				stroke: isBottleneck ? COLORS.warn : COLORS.borderStrong,
				strokeWidth: isBottleneck ? 1.5 : .8
			}
		}), h("text", {
			x: pos.x,
			y: pos.y + 4,
			textAnchor: "middle",
			style: {
				fill: COLORS.text,
				fontSize: 11.5
			}
		}, label)));
	}
	const edges = [];
	for (const [index, edge] of meta.edges.entries()) {
		const from = positions.get(edge.from);
		const to = positions.get(edge.to);
		if (!from || !to) continue;
		edges.push(h("line", {
			key: `edge-${index}`,
			x1: from.x,
			y1: from.y,
			x2: to.x,
			y2: to.y,
			style: {
				stroke: COLORS.borderStrong,
				strokeWidth: .8,
				opacity: .75
			}
		}));
	}
	if (meta.nodes.length === 0) return h("div", { style: S.small }, t("label.noChain"));
	return h("div", { style: S.graphWrap }, h("svg", {
		viewBox: `0 0 ${width} ${height}`,
		width: "100%",
		height: Math.min(360, height),
		role: "img",
		"aria-label": `${meta.industry} ${t("title.map")}`
	}, tierColumns.map((tier) => h("text", {
		key: tier,
		x: xOf[tier] ?? 250,
		y: 20,
		textAnchor: "middle",
		style: {
			fill: COLORS.caption,
			fontSize: 11
		}
	}, `${tierNames[tier] ?? tierLabels[tier]} ${tier}`)), edges, nodes));
}
function MapBody({ meta, t, openFile }) {
	return h(react.Fragment, null, h("div", { style: S.row }, h("span", { style: S.chip }, `${t("label.industry")}: ${meta.industry}`), h("span", { style: S.chip }, `${t("label.nodes")}: ${meta.nodes.length}`), h("span", { style: S.chip }, `${t("label.edges")}: ${meta.edges.length}`), h("span", { style: S.chip }, `${t("label.gaps")}: ${meta.gaps.length}`)), h(MapGraph, {
		meta,
		t
	}), meta.bottlenecks && meta.bottlenecks.length > 0 ? h("div", null, h("div", { style: S.sectionTitle }, t("label.bottlenecks")), h(Chips, {
		items: meta.bottlenecks.map((item) => `${item.name} (${item.kind})`),
		tone: "warn"
	})) : null, h("div", { style: S.sectionTitle }, t("label.gaps")), meta.gaps.length > 0 ? h("ul", { style: S.list }, meta.gaps.map((gap, index) => h("li", { key: index }, gap))) : h("div", { style: S.small }, t("label.noGaps")), h("div", { style: S.row }, h(OpenButton, {
		path: meta.chainPath,
		label: t("action.openMap"),
		openFile
	}), h(OpenButton, {
		path: meta.svgPath,
		label: t("action.openSvg"),
		openFile
	})), h("div", { style: S.code }, meta.chainPath));
}
function TrackBody({ meta, t }) {
	if (meta.background) return h(react.Fragment, null, h("div", { style: S.row }, h("span", { style: S.chip }, `${t("label.background")}: ${meta.background.jobId}`)), h("div", { style: S.code }, meta.background.note), h("div", { style: S.code }, meta.path));
	return h(react.Fragment, null, h("div", { style: S.row }, h("span", { style: S.chip }, `${t("label.added")}: ${meta.addedCount}`), h("span", { style: S.chip }, `${t("label.total")}: ${meta.total}`), h("span", { style: S.chip }, `${t("label.duplicates")}: ${meta.duplicates}`), h("span", { style: S.chip }, `${t("label.blocked")}: ${meta.blocked}`), h("span", { style: S.chip }, `${t("label.tooOld")}: ${meta.tooOld}`)), meta.added && meta.added.length > 0 ? h("div", null, h("div", { style: S.sectionTitle }, t("label.added")), h("ul", { style: S.list }, meta.added.map((entry, index) => h("li", { key: index }, `${entry.date || "?"} — ${entry.title}`, entry.sourceRef ? ` (${entry.sourceRef})` : "", h("div", { style: S.code }, entry.url))))) : null, h("div", { style: S.code }, meta.path));
}
function CompanyBody({ meta, t, openFile }) {
	if (meta.kind === "company-scan-batch") return h(react.Fragment, null, h("div", { style: S.row }, h("span", { style: S.chip }, `${t("label.mode")}: ${meta.mode === "parallel" ? t("label.modeParallel") : t("label.modeSequential")}`), h("span", { style: S.chip }, `${t("label.recorded")}: ${meta.results.length}`), h("span", { style: S.chip }, `${t("label.failures")}: ${meta.failures.length}`)), meta.degraded ? h("div", { style: S.chipWarn }, `${t("label.degraded")}: ${meta.degraded}`) : null, h("ul", { style: S.list }, meta.results.map((result) => h("li", { key: result.slug }, h("button", {
		type: "button",
		style: S.button,
		onClick: (event) => {
			event.stopPropagation();
			openFile?.(result.cardPath);
		}
	}, result.name), ` · ${result.metricCount} ${t("label.metrics")} · ${result.gapCount} ${t("label.gaps")}`))), meta.failures.length > 0 ? h("div", null, h("div", { style: S.sectionTitle }, t("label.failures")), h("ul", { style: S.list }, meta.failures.map((failure) => h("li", { key: failure.name }, `${failure.name}: ${failure.reason}`)))) : null);
	return h(react.Fragment, null, h("div", { style: S.row }, h("span", { style: S.chip }, meta.name), meta.ticker ? h("span", { style: S.chip }, meta.ticker) : null, meta.status ? h("span", { style: S.chip }, `${meta.status}${meta.statusAsOf ? ` (${meta.statusAsOf})` : ""}`) : null, ...(meta.industries || []).map((industry) => h("span", {
		key: industry,
		style: S.chip
	}, industry))), h("div", { style: S.row }, h("span", { style: S.chip }, `${t("label.figures")}: ${meta.figureCount}`), h("span", { style: S.chip }, `${t("label.webSources")}: ${meta.webSourceCount}`), h("span", { style: S.chip }, `${t("label.gaps")}: ${meta.gapCount}`)), meta.metrics && meta.metrics.length > 0 ? h("div", { style: S.grid }, meta.metrics.flatMap((metric, index) => [h("span", { key: `k-${index}` }, `${metric.key} (${metric.asOf})`), h("span", { key: `v-${index}` }, `${metric.value}${metric.unit || ""} · ${metric.source}`)])) : h("div", { style: S.small }, t("label.noMetrics")), h("div", { style: S.row }, h(OpenButton, {
		path: meta.cardPath,
		label: t("action.openCard"),
		openFile
	})), h("div", { style: S.code }, meta.cardPath));
}
function ReportBody({ meta, t, openFile }) {
	const vc = meta.verdictCounts;
	return h(react.Fragment, null, h("div", { style: S.row }, h("span", { style: S.chip }, `${t("label.engine")}: ${meta.engine}`), h("span", { style: S.chip }, `${t("label.claims")}: ${meta.claims}`), h("span", { style: S.chip }, `${t("label.evidence")}: ${meta.evidence}`), vc ? h("span", { style: S.chip }, `${t("label.verified")}: ${vc.verified} · ${t("label.unverified")}: ${vc.unverified} · ${t("label.contradicted")}: ${vc.contradicted}`) : null), meta.sealHash ? h("div", null, h("div", { style: S.sectionTitle }, t("label.seal")), h("div", { style: S.code }, meta.sealHash)) : null, h("div", { style: S.grid }, h("span", null, t("label.review")), h("span", null, meta.review.mode === "job" ? `${t("label.job")} ${meta.review.jobId}` : `${t("label.skipped")} (${meta.review.note})`), h("span", null, t("label.perspectives")), h("span", null, meta.perspectives.mode === "job" ? `${t("label.job")} ${meta.perspectives.jobId}` : `${t("label.skipped")} (${meta.perspectives.note})`), h("span", null, t("label.machineCheck")), h("span", null, String(meta.machineCheckCount)), h("span", null, t("label.generatedAt")), h("span", null, meta.generatedAt)), h("div", { style: S.row }, h(OpenButton, {
		path: meta.reportFile,
		label: t("action.openReport"),
		openFile
	}), h(OpenButton, {
		path: meta.manifestFile,
		label: t("action.openManifest"),
		openFile
	})), h("div", { style: S.code }, meta.reportDir), meta.gaps.length > 0 ? h("div", null, h("div", { style: S.sectionTitle }, t("label.gaps")), h("ul", { style: S.list }, meta.gaps.map((gap, index) => h("li", { key: index }, gap)))) : null);
}
function SourceBody({ meta, t }) {
	return h(react.Fragment, null, h("div", { style: S.row }, h("span", { style: S.chip }, `${t("label.sourceRef")}: ${meta.sourceRef}`), h("span", { style: S.chip }, `${t("label.kind")}: ${meta.kind}`), h("span", { style: S.chip }, `${t("label.bytes")}: ${meta.bytes}`)), h("div", { style: S.grid }, h("span", null, t("label.origin")), h("span", { style: S.code }, meta.origin), meta.finalUrl ? h("span", null, t("label.finalUrl")) : null, meta.finalUrl ? h("span", { style: S.code }, meta.finalUrl) : null, h("span", null, t("label.sha256")), h("span", { style: S.code }, meta.sha256), meta.contentPath ? h("span", null, t("label.snapshot")) : null, meta.contentPath ? h("span", { style: S.code }, meta.contentPath) : null), meta.truncated ? h("div", { style: S.chipWarn }, t("label.truncated")) : null, meta.note ? h("div", { style: S.small }, `${t("label.note")}: ${meta.note}`) : null);
}
function ResearchToolCard(props) {
	const { block, phase, toolName, t } = props;
	const tr = typeof t === "function" ? t : (key) => key;
	const disclosure = props.useDisclosure();
	const meta = phase === "result" && block && block.meta && typeof block.meta === "object" ? block.meta : null;
	const state = phaseKey(phase, block);
	const error = phase === "result" && block && block.isError;
	const summary = summaryFor(meta, tr);
	const hasBody = phase === "result" && (meta || textBlocks(block).length > 0);
	return h("div", {
		style: S.card,
		"data-research-tool": toolName
	}, h("div", {
		style: S.header,
		role: "button",
		tabIndex: 0,
		"aria-expanded": disclosure.expanded,
		onClick: hasBody ? disclosure.toggle : void 0,
		onKeyDown: hasBody ? (event) => {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault();
				disclosure.toggle();
			}
		} : void 0
	}, h("span", { style: S.title }, tr(titleKey(toolName))), h("span", { style: error ? { ...S.chipErr } : S.chip }, tr(state)), h("span", { style: S.summary }, summary), hasBody ? h("span", {
		style: S.small,
		"aria-hidden": true
	}, disclosure.expanded ? "▾" : "▸") : null), disclosure.expanded && hasBody ? h("div", { style: S.body }, meta && meta.kind === "industry-map" ? h(MapBody, {
		meta,
		t: tr,
		openFile: props.openFile
	}) : null, meta && meta.kind === "industry-track" ? h(TrackBody, {
		meta,
		t: tr
	}) : null, meta && (meta.kind === "company-scan" || meta.kind === "company-scan-batch") ? h(CompanyBody, {
		meta,
		t: tr,
		openFile: props.openFile
	}) : null, meta && meta.kind === "industry-report" ? h(ReportBody, {
		meta,
		t: tr,
		openFile: props.openFile
	}) : null, meta && meta.kind === "industry-source" ? h(SourceBody, {
		meta,
		t: tr
	}) : null, !meta ? h("pre", { style: S.pre }, textBlocks(block)) : null, h("div", { style: S.small }, tr("label.researchOnly"))) : null);
}
const TOOLVIEW_KEYS = [
	"industry_map",
	"industry_track",
	"industry_source",
	"company_scan",
	"industry_report"
];
function apply(ctx) {
	ctx.effect(() => ctx.locale.register(NS, {
		zh,
		en
	}), "industry-research: dictionaries");
	for (const key of TOOLVIEW_KEYS) ctx.slots.inject("tool.call.toolview", () => ctx.slots.register({
		name: "tool.call.toolview",
		key,
		locale: NS
	}, ResearchToolCard));
}
//#endregion
exports.apply = apply;
exports.inject = inject;


return module.exports;
} });
