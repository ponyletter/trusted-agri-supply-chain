# 可信农产品供应链的区块链构建路径研究

[English](README.md)

本仓库用于跟踪《安徽农学通报》投稿论文《可信农产品供应链的区块链构建路径研究》的修订。通过 GitHub Issues 拆分任务，第1轮修改稿见 [`journal-submission/revision-1/`](journal-submission/revision-1/)（对应 Issue #3），第2轮修改稿见 [`journal-submission/revision-2/`](journal-submission/revision-2/)（方案见 Issue #5，交付见 Issue #6）。

## 编辑要求

| 校样章节 | 待处理事项 |
| --- | --- |
| 1. 区块链相关技术 | 介绍技术框架，说明现有溯源技术的不足，并交代物联网在源头数据采集中的角色。 |
| 2. 区块链重构农业供应链优势 | 说明分布式账本、共识机制和智能合约的作用，同时指出第三节还需解决的问题。 |
| 3. 可信供应链构建的核心技术路径 | 将构建措施逐项对应到前两节提出的问题，明确物联网、联盟链以及链上链下融合存储各自的用途。 |

## 待替换图片

| 当前期刊校样 | 最新版 |
| --- | --- |
| 图1 农产品供应链溯源应用模型 | [图3-2 农产品供应链溯源流程图](thesis-materials/replacement-figures/figure-3-2-supply-chain-traceability-flow.png) |
| 图2 联盟链网络技术架构 | [图2-3 Fabric业务网络架构](thesis-materials/replacement-figures/figure-2-3-fabric-business-network.png) |

采用 `thesis-materials/replacement-figures/` 中的两份图片。替换后在 Word 中核对期刊图号、图题和正文引用。

## Issue 协作

Issue 标题以英文为主，可附中文原文方便定位。每条 Issue 写明涉及的章节或图号、修改要求及验收方式。

## 资料索引

- [目前编辑意见](editorial-feedback.txt)保留原始修订反馈。
- [期刊投稿资料](journal-submission/)包含原投稿 Word、期刊校样 PDF 和原投稿图片。
- [《安徽农学通报》投稿须知](journal-submission/formatting/submission-guidelines.docx)用于核对投稿流程、稿件必备内容以及图表、单位和参考文献的规范。
- [论文模板与格式核对清单](journal-submission/formatting/manuscript-template-and-formatting-checklist.doc)提供 Word 排版样式及常见问题说明，可用于核对标题层级、摘要、单位、三线表和参考文献。
- [硕士论文资料](thesis-materials/)包含硕士论文 Word 和配图，[replacement-figures](thesis-materials/replacement-figures/) 中存放两张拟替换的最新版图片。
- [第1轮修改稿](journal-submission/revision-1/)包含修改稿 Word（`revised-manuscript.docx` 与 `.doc`）、修改说明、处理后的图片，以及由 `build/content.js` 生成 Word 的脚本；另有[修改稿 Markdown 阅读副本](markdown/revised-manuscript.md)。
- [原投稿稿 Markdown](markdown/submitted-manuscript.md)和[期刊校样 Markdown](markdown/journal-proof.md)供查阅和复制，分页与排版以原文件为准。
- [第2轮编辑批注稿](journal-submission/revision-2/editor-annotated-manuscript.docx)保留编辑返回的 Word 原件及其中的 5 条批注。
- [第2轮修改稿](journal-submission/revision-2/)包含修改稿 Word（`revised-manuscript.docx` 与 `.doc`）、逐条回复编辑批注的[修改说明](journal-submission/revision-2/response-to-editor.md)（另有 `.docx`）、图片，以及由 `build/content.js` 生成 Word 的脚本；另有[修改稿 Markdown 阅读副本](markdown/revised-manuscript-2.md)。正文第1—3节和表1统一按源头采集、跨主体协同、证据留存3个环节组织。
- [已发表样文 TXT](journal-submission/formatting/published-examples/)收录 14 篇《安徽农学通报》样文，可检索文章结构与表述；版式以 PDF 原页为准。
