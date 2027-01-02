# dsh-industry-research

[![npm version](https://img.shields.io/npm/v/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![CI status](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-industry-research/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-industry-research/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![npm downloads](https://img.shields.io/npm/dm/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-industry-research?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-industry-research?ref=badge)

**उद्योग अनुसंधान को सत्यापन योग्य साक्ष्य श्रृंखला में बदलें — हर आंकड़े के साथ स्रोत और तिथि होती है, और हर कमी स्पष्ट रूप से घोषित की जाती है।**

उद्योग और कंपनी अनुसंधान के लिए एक DeepSeek Harness डोमेन पैक: 5 वर्कस्पेस टूल, 2 द्विभाषी कार्यप्रणाली स्किल, और एक append-only `versions.jsonl` आर्टिफैक्ट लेजर। हर संख्यात्मक मीट्रिक के लिए पंजीकृत `sourceRef` आवश्यक है, अनुपलब्ध मान स्पष्ट गैप स्लॉट के रूप में रहते हैं, और बाहरी फ़ेच केवल `ctx.web` के माध्यम से सार्वजनिक स्रोतों पर अनुसंधान सहायता के लिए चलते हैं।

<!-- automd:compat -->
> संगतता: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · लाइसेंस `Apache-2.0` · अंतिम सत्यापन `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **21,983** (2026-08-19 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-08-19:2026-12-21/dsh-industry-research); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-industry-research
```

![Real tool card screenshot of dsh-industry-research in DeepSeek Harness Web UI showing expanded industry_map input and real output](docs/assets/dsh-industry-research-tool-card-2026-12-13.png)

*वास्तविक स्क्रीनशॉट (2026-12-13, DSH `dsh-v0.3.0-rc.1` Web UI): रिपॉजिटरी के baijiu फिक्स्चर पर चलते `industry_map`, `company_scan`, और `industry_report` के वास्तविक टूल कार्ड। केवल अनुसंधान के लिए, निवेश सलाह नहीं।*

*कम्युनिटी प्लगइन, DeepSeek से संबद्ध नहीं। मुख्य रिपॉजिटरी: <https://github.com/PerryLink/dsh-industry-research> ([Gitee मिरर](https://gitee.com/perrylink/dsh-industry-research))।*

## यह क्या है

`dsh-industry-research` उद्योग अनुसंधान को एक पुनरुत्पादनीय पाइपलाइन में व्यवस्थित करता है: स्रोत पंजीकृत करें और वैल्यू-चेन ग्राफ़ बनाएं, सार्वजनिक नीति और समाचारों को वर्ज़न की गई टाइमलाइन में ट्रैक करें, कंपनी फ़ाइलों को संरचित क्विक-लुक कार्ड में स्कैन करें, और एक सत्यापन योग्य रिपोर्ट तैयार करें। हर मान वाले मीट्रिक को पंजीकृत `sourceRef` का संदर्भ देना अनिवार्य है, और गायब डेटा स्पष्ट गैप के रूप में रहता है। जब `dsh-research-report` माउंट होता है, तो रिपोर्ट `ctx.researchReport` के माध्यम से सील होती हैं; अन्यथा अंतर्निहित फ़ॉलबैक `engine: 'builtin-fallback'` टैग के साथ वर्ज़न किए गए आर्टिफैक्ट लिखता है।

![dsh-industry-research architecture diagram showing industry_map, industry_track, and company_scan feeding the SHA-256 evidence registry, industry_report contract gate, dual output paths, and versions.jsonl ledger](docs/assets/dsh-industry-research-flow-v5-light.svg)

*आर्किटेक्चर: तीन स्रोत (`industry_map` / `industry_track` / `company_scan`) → SHA-256 साक्ष्य रजिस्ट्री → `industry_report` कॉन्ट्रैक्ट गेट → दोहरा आउटपुट (`ctx.researchReport` सील या `builtin-fallback`), हैश-जाँचे गए `versions.jsonl` द्वारा समर्थित।*

## त्वरित शुरुआत

1. **इंस्टॉल करें** (npm अनुशंसित; सक्रिय करने के लिए प्रोफ़ाइल पुनरारंभ करें):

   ```sh
   # npm चैनल (अनुशंसित)
   dsh plugin --profile web add dsh-industry-research
   # git चैनल (पिन किया गया कमिट या नवीनतम main)
   dsh plugin --profile web add github:PerryLink/dsh-industry-research
   ```

2. **न्यूनतम कॉन्फ़िगरेशन** (सीधे काम करता है; रूट पथ बदलने या ऑफ़लाइन मोड सक्षम करने के लिए ही ओवरराइड करें):

   ```yaml
   - insert:
       - id: dsh-industry-research
         name: dsh-industry-research
         config:
           industryRoot: industry-research
           offline: false
   ```

3. **सत्यापित करें और अनइंस्टॉल करें**:

   ```sh
   dsh --profile web --dump-config | grep dsh-industry-research
   # Windows PowerShell
   dsh --profile web --dump-config | Select-String dsh-industry-research
   # सत्र में: industry-research-method लोड करें, industry_map → industry_track → industry_report चलाएं
   # अनइंस्टॉल: dsh plugin --profile web remove dsh-industry-research
   ```

### रनटाइम ओवरहेड और अनुमतियों का सारांश

| आयाम | विवरण |
|---|---|
| माउंटेड सतहें | 5 टूल (`industry_map`, `industry_track`, `industry_source`, `company_scan`, `industry_report`), 2 द्विभाषी स्किल, रीड-ओनली `ctx.industryResearch` सेवा, वैकल्पिक `/industry-research` कमांड, और Web टूल कार्ड |
| घोषित अनुमतियाँ | `fs:workspace-write`, `network:ctx-web-only`, `session:read`, `native-code:none`; बिना किसी नेटिव बाइनरी के वर्कस्पेस-स्कोप्ड I/O |
| नेटवर्क और टेलीमेट्री | सार्वजनिक स्रोत और RSS/Atom केवल `ctx.web` द्वारा; `offline: true` पर पूरी तरह ऑफ़लाइन; शून्य टेलीमेट्री — देखें [PRIVACY.md](PRIVACY.md) |
| प्रदर्शन और लागत | बिना अतिरिक्त मॉडल कॉल के स्थानीय निर्धारक फ़ाइल I/O और SHA-256 जांच; फ़ेच बजट `track.*` और `fetchTimeoutMs` से सीमित |

### DSH Desktop Market से इंस्टॉल करें

DSH Desktop Market में सभी PerryLink प्लगइन ब्राउज़ करें: **Market → Sources → Add Source → पेस्ट करें** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Select**। इंस्टॉलेशन अभी भी npm पहचान सत्यापन और आपकी पुष्टि से होकर गुजरता है।

## मुख्य क्षमताएँ

- **`industry_source`**: सार्वजनिक URL (`ctx.web` के माध्यम से सीमित स्नैपशॉट के साथ) या वर्कस्पेस फ़ाइल को `sources.json` में पंजीकृत करता है और `sourceRef` के लिए स्थिर `S<n>` संदर्भ लौटाता है।
- **`industry_map`**: मान वाले मीट्रिक पर अनिवार्य `sourceRef`, स्थिति दावों पर `statusAsOf`, वैकल्पिक `taxonomyCode` सत्यापन और निर्धारक `chain.svg` रेंडरिंग (`renderSvg: true`) के साथ upstream/midstream/downstream चेन ग्राफ़ (`chain.json`) बनाता या अपडेट करता है।
- **`industry_track`**: `ctx.web` विषय खोज, स्पष्ट `urls`, RSS/Atom `feeds` और होस्ट allow/blocklist के माध्यम से सार्वजनिक नीति और समाचारों को वर्ज़न किए गए `timeline.jsonl` में ट्रैक करता है; `ctx.jobs` के जरिए `background: true` का समर्थन करता है।
- **`company_scan`**: वर्कस्पेस टेक्स्ट/टैबुलर फ़ाइलें (तथा `ctx.officeKit` माउंट होने पर Office फ़ॉर्मेट; PDF शामिल नहीं) पढ़ता है, रूपरेखा और संख्यात्मक उम्मीदवार पंक्तियाँ `card.json` + `card.md` में निकालता है, बैच `companies` और वैकल्पिक `parallel: true` के साथ।
- **`industry_report`**: `versions.jsonl` हैश सत्यापित करता है, डिलीवरी कॉन्ट्रैक्ट और निर्धारक bull/bear जांच लागू करता है, और `ctx.researchReport` के माध्यम से सील करता है या वर्ज़न की गई `builtin-fallback` रिपोर्ट + मैनिफेस्ट जारी करता है।
- **द्विभाषी स्किल और सतहें**: `industry-research-method` और `company-research-method` (`skills/` और `skills-en/`) शामिल हैं, टाइप्ड `industry-research/*` Cordis इवेंट उत्सर्जित करता है, और Web टूल कार्ड, वैकल्पिक `presets/industry-research.patch.yml`, `ctx.industryResearch`, और `/industry-research` प्रदान करता है।

### टूल और सतहें

| सतह | प्रकार | विवरण |
|---|---|---|
| `industry_source` | टूल | सार्वजनिक URL या वर्कस्पेस फ़ाइलों को SHA-256 के साथ `S<n>` के रूप में पंजीकृत करें |
| `industry_map` | टूल | `chain.json` / `chain.svg` को सत्यापित और सहेजें, गैप और बाधाएँ सूचीबद्ध करें |
| `industry_track` | टूल | सार्वजनिक फ़ीड/URL खोजें और वर्ज़न किए गए `timeline.jsonl` में स्नैपशॉट करें |
| `company_scan` | टूल | कंपनी डेटा फ़ाइलों को `card.json` + `card.md` में स्कैन करें (एकल या बैच) |
| `industry_report` | टूल | हैश और कॉन्ट्रैक्ट सत्यापित करें, फिर सील या फ़ॉलबैक वर्ज़न रिपोर्ट जारी करें |
| `ctx.industryResearch` | सेवा | रीड-ओनली `listIndustries` और `readArtifacts` |
| `/industry-research` | कमांड | उद्योग आर्टिफैक्ट और स्पष्ट गैप सूचीबद्ध करें (`ctx.commands` आवश्यक) |

### उदाहरण

देखी गई सफलता (स्पष्ट गैप पहचान के साथ `industry_map` ऑफ़लाइन ग्राफ़):

```sh
industry_map({
  industry: "示例",
  web: false,
  chain: {
    nodes: [
      { id: "up", name: "上游原料", tier: "upstream", metrics: [{ key: "价格", value: 10, unit: "元", asOf: "2026-01-01", sourceRef: "S1" }] },
      { id: "down", name: "下游渠道", tier: "downstream", metrics: [{ key: "占比" }] }
    ],
    edges: [{ from: "up", to: "down" }]
  }
})
```

```text
节点 2 / 边 1；缺口 2 项。
缺口清单：节点「下游渠道」(down) 的指标「占比」待补（无来源数值）；产业链缺少 midstream 层节点
web 辅助未执行：调用方指定 web: false
```

देखी गई विफलता शाखा (`sourceRef` के बिना मान वाला मीट्रिक स्पष्ट रूप से विफल होता है):

```text
isError=true; error.message=chain 校验失败（1 项）：node "upstream-1" metric "市场规模" carries a value without a sourceRef — register the source or mark the slot 待补 (omit value)
```

### डेटा लेआउट

```text
<workspace>/<industryRoot>/
  versions.jsonl                 # आर्टिफैक्ट वर्ज़न लेजर (SHA-256 + टाइमस्टैम्प + परिवर्तन प्रकार)
  <industry>/chain.json          # industry_map (वैकल्पिक chain.svg)
  <industry>/timeline.jsonl      # industry_track
  <industry>/sources.json        # पंजीकृत स्रोत संदर्भ (S1, S2...)
  <industry>/reports/<ts>/       # industry_report (report.md + manifest.json)
  companies/<company>/card.*     # company_scan
```

## कॉन्फ़िगरेशन

स्थिर कॉन्फ़िगरेशन आपके प्रोफ़ाइल की `cordis.patch.yml` में Schemastery `Config` फ़ील्ड के रूप में रहता है; अमान्य मान लोड होने पर स्पष्ट रूप से विफल होते हैं। `id` द्वारा ओवरराइड करने पर पूरी पंक्ति बदल जाती है, इसलिए सभी आवश्यक कुंजियाँ फिर से लिखें।

सबसे अधिक प्रयुक्त कुंजियाँ:

| कुंजी | डिफ़ॉल्ट | अर्थ |
|---|---|---|
| `enabled` | `true` | मुख्य टॉगल; `false` कोई क्षमता माउंट नहीं करता |
| `industryRoot` | `industry-research` | आर्टिफैक्ट रूट निर्देशिका (सत्र वर्कस्पेस के सापेक्ष या पूर्ण) |
| `fetchTimeoutMs` | `20000` | `ctx.web` खोज/फ़ेच के लिए प्रति-अनुरोध टाइमआउट (ms) |
| `timelineMaxEntries` | `500` | `timeline.jsonl` में प्रति उद्योग रखी जाने वाली अधिकतम प्रविष्टियाँ |
| `sourceAllowlist` | `[]` | अनुमत स्रोत होस्टनेम (खाली = सभी अनुमत) |
| `sourceBlocklist` | `[]` | अवरुद्ध स्रोत होस्टनेम (allowlist पर प्राथमिकता) |
| `offline` | `false` | केवल स्थानीय वर्कस्पेस डेटा का उपयोग करने वाला ऑफ़लाइन मोड |
| `skillsDir` | *(अनिर्धारित)* | स्पष्ट स्किल निर्देशिका ओवरराइड; डिफ़ॉल्ट रूप से `skills/` या `skills-en/` |
| `skillsLocale` | `zh` | अंतर्निहित कार्यप्रणाली स्किल भाषा: `zh` या `en` |
| `reportLocale` | `zh` | रिपोर्ट बॉयलरप्लेट भाषा: `zh` या `en` |

सभी **17 कॉन्फ़िगरेशन कुंजियों** (जिसमें `track.*` और `scan.*` शामिल हैं) और प्रोफ़ाइल पैच उदाहरणों के लिए [docs/configuration.md](docs/configuration.md) देखें।

## सामान्य प्रश्न (FAQ)

### डेटा कहाँ संग्रहीत होता है, और क्या कुछ बाहर भेजा जाता है?

सभी आर्टिफैक्ट `<workspace>/<industryRoot>/` के अंतर्गत रहते हैं। प्लगइन कोई क्रेडेंशियल संग्रहीत नहीं करता और कोई सीधी नेटवर्क कॉल नहीं करता; वेब फ़ेच केवल होस्ट `ctx.web` के माध्यम से चलते हैं, और `offline: true` नेटवर्क पहुंच को पूरी तरह बंद कर देता है। पेवॉल स्रोतों को मैन्युअल रूप से निर्यात करें और `dataFiles` के माध्यम से दें।

### यदि `ctx.web` या `ctx.researchReport` माउंट नहीं है तो क्या होगा?

कुछ भी चुपचाप विफल नहीं होता। `ctx.web` न होने पर `industry_track` अनुपलब्ध क्षमता का नाम बताते हुए स्पष्ट विफल होता है; `ctx.researchReport` न होने पर `industry_report` दावों को `unverified` चिह्नित करते हुए `builtin-fallback` पर जाता है। `ctx.jobs` न होने पर `parallel: true` क्रमिक रूप से चलता है, जबकि `background: true` स्पष्ट विफल होता है।

### क्या यह अन्य प्लगइन के साथ टकराएगा?

नहीं। यह केवल `skills` और `tools` इंजेक्ट करता है, कॉल के समय `ctx.get(...)` के जरिए वैकल्पिक सेवाएँ खोजता है, और कोई वॉटरफ़ॉल लिसनर या HTTP रूट पंजीकृत नहीं करता।

### प्रदर्शन ओवरहेड क्या है?

मुख्य संचालन बिना किसी मॉडल कॉल के निर्धारक स्थानीय I/O और SHA-256 हैशिंग हैं। नेटवर्क गतिविधि केवल `track.maxFetchesPerCall` और `fetchTimeoutMs` से सीमित स्पष्ट ट्रैकिंग/फ़ेचिंग पथों पर होती है।

### क्या यह सीधे PDF पढ़ सकता है?

नहीं। यह `.md/.txt/.csv/.tsv/.json` पढ़ता है (साथ ही `ctx.officeKit` माउंट होने पर Office फ़ॉर्मेट)। पहले PDF को टेक्स्ट या CSV में बदलें।

## सुरक्षा सीमाएँ

- **वर्कस्पेस अलगाव**: उद्योग और कंपनी के नाम एकल पथ खंड के रूप में सत्यापित होते हैं; डेटा फ़ाइलें दो-तरफ़ा `path.resolve` कंटेनमेंट जांच से गुजरती हैं।
- **रचना द्वारा प्रामाणिकता**: पंजीकृत स्रोतों में SHA-256 हैश होते हैं, बिना स्रोत के नंबर सत्यापन में विफल होते हैं, और दूषित टाइमलाइन पंक्तियाँ स्पष्ट रूप से छोड़ी और गिनी जाती हैं।
- **ईमानदार अवनति**: अनुपलब्ध वैकल्पिक सेवाएँ स्पष्ट विफल होती हैं या स्पष्ट रूप से लेबल किए गए फ़ॉलबैक आर्टिफैक्ट बनाती हैं।
- **उत्क्रमणीय पंजीकरण**: स्वच्छ अनलोड के लिए सभी योगदान `ctx.effect()` / `register()` का उपयोग करते हैं।
- **केवल-अनुसंधान अनुपालन**: टूल विवरण, कार्ड और रिपोर्ट में केवल-अनुसंधान अस्वीकरण और दिनांकित स्रोत संदर्भ होते हैं।

## अनुमतियाँ और डेटा

- **घोषित अनुमतियाँ**: `fs:workspace-write`, `network:ctx-web-only`, `session:read`, `native-code:none`।
- **संग्रहण**: केवल `<workspace>/<industryRoot>/` के अंतर्गत लिखता है; कोई क्रेडेंशियल संग्रहीत नहीं करता।
- **टेलीमेट्री**: कोई नहीं। PerryLink को कोई एनालिटिक्स, खाता या डेटा ट्रांसमिशन नहीं — देखें [PRIVACY.md](PRIVACY.md)।

## ज्ञात सीमाएँ

- **Cordis इवेंट सत्र लॉग से बाहर रहते हैं**: `industry-research/*` अवलोकन इवेंट हैं; स्थायी स्थिति वर्कस्पेस आर्टिफैक्ट और `versions.jsonl` में रहती है।
- **रिपोर्ट वर्कस्पेस फ़ाइलें ही रहती हैं**: वर्ज़न की गई रिपोर्ट वर्कस्पेस निर्देशिका में रहती हैं और Web कार्ड से होस्ट फ़ाइल-ओपन क्रियाओं द्वारा खुलती हैं।
- **कोई PDF पार्सर नहीं**: पहले PDF को टेक्स्ट/CSV में बदलें; Office रूपांतरण के लिए वैकल्पिक `ctx.officeKit` चाहिए।
- **टूल गद्य चीनी-प्रथम रहता है**: स्किल और रिपोर्ट बॉयलरप्लेट `skillsLocale`/`reportLocale` का पालन करते हैं, जबकि टूल विवरण और कच्चे रेंडर किए गए आउटपुट अपनी मूल भाषा में रहते हैं।
- **इंजन प्रोवेनेंस टैग**: `dsh-research-report` इनलाइन वर्कस्पेस साक्ष्य को `originUnverified` टैग करता है और परिणामों में वह नोट दिखाता है।
- **यांत्रिक ऑटो-ड्राफ्ट**: वर्णनात्मक गुणवत्ता पंजीकृत साक्ष्य पर आधारित LLM द्वारा लिखे गए `draft` से आती है।

## अंतर-संचालनीयता

- **न्यूनतम इंजेक्शन**: `inject = ['skills', 'tools']`; वैकल्पिक `ctx.web`, `ctx.researchReport`, `ctx.jobs`, और `ctx.officeKit` को `ctx.get(...)` से, और `ctx.commands` को वैकल्पिक `ctx.inject` से हल किया जाता है।
- **शून्य साझा लिसनर**: कोई वॉटरफ़ॉल लिसनर (`agent/pre-step`, `tools/*`) पंजीकृत नहीं करता, जिससे श्रृंखला में हस्तक्षेप नहीं होता।
- **अलग स्किल प्रदाता**: वैश्विक स्किल रूट को ओवरराइड किए बिना `includeDefaultRoots: false` के साथ `industry-research` के रूप में माउंट होता है।
- **शेड्यूलिंग और प्रीसेट**: आवर्ती रिफ़्रेश होस्ट शेड्यूलिंग का उपयोग करते हैं (देखें [docs/scheduling.md](docs/scheduling.md)); वैकल्पिक स्टैंडअलोन प्रीसेट `presets/industry-research.patch.yml` में है।

## संगतता

| आयाम | स्थिति |
|---|---|
| Harness | DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (अंतिम सत्यापन `dsh-v0.4.0-rc.1`, 2026-12-24) |
| Node | `^24.22.3 \|\| >=26.13.1` (ESM) |
| प्लेटफ़ॉर्म | क्रॉस-प्लेटफ़ॉर्म (TypeScript होस्ट + वैकल्पिक lazy-CJS Web टूल कार्ड) |
| वैकल्पिक सेवाएँ | `ctx.web`, `ctx.researchReport`, `ctx.jobs`, `ctx.officeKit`, `ctx.commands` |

## विकास और पारिस्थितिकी तंत्र

```sh
pnpm install
pnpm run typecheck && pnpm run typecheck:ci
pnpm test
pnpm run build
pnpm run verify:self-contained && pnpm run verify:artifacts
pnpm run verify:readme-sync && pnpm run verify:skills
pnpm run pack:check
```

- मिरर और वितरण: [Gitee मिरर](https://gitee.com/perrylink/dsh-industry-research) · [dshfind पृष्ठ](https://dshfind.com/plugins/PerryLink/dsh-industry-research) · [DSH Market](https://dsh.market/) · `dsh1024` ([deepseek1024.com](https://deepseek1024.com))
- गुणवत्ता और गाइड: [OpenSSF Scorecard](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-industry-research) · [dsh-plugin-doctor](https://github.com/PerryLink/dsh-plugin-doctor#verified-徽章) · [इकोसिस्टम फ़ील्ड गाइड](https://perrylink.github.io/dsh-plugin-guide/)

## परिवार और श्रेय

[PerryLink](https://github.com/PerryLink) DeepSeek Harness प्लगइन परिवार का हिस्सा — संपूर्ण कैटलॉग के लिए [docs/family.md](docs/family.md) देखें। यदि यह प्लगइन आपके कार्यप्रवाह में मदद करता है, तो रिपॉजिटरी को स्टार देने पर विचार करें; इश्यू और पुल रिक्वेस्ट का स्वागत है।

[Apache License 2.0](LICENSE) के तहत लाइसेंस प्राप्त।
