[English](README.md) | 中文

# 给 DeepSeek Harness 插上知识库和数据库

`@vikabase/dsh-plugin` 把 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 接入 [VikaBase](https://vikabase.com/)，让 Agent 能读取可信知识、处理结构化数据，并把每一次写入提案交给人审阅。

它让 Agent 获得超越单次对话的长期上下文，但不会让 Agent 静默改写你的事实来源。

## 从源码安装

需要 Node.js 24.18 以上、pnpm 和 DeepSeek Harness 0.2.x。进入仓库的 `dsh-plugin` 目录后运行以下命令。

```sh
pnpm install
pnpm build
pnpm exec dsh plugin --profile web add "$PWD"
```

默认配置连接 `https://vikabase.com`，通过浏览器授权。请勿在配置文件中写入凭证。

### 启动 DeepSeek Harness

```bash
npx @deepseek-ai/dsh --profile web
```

如果已经全局安装 `dsh`，可以用 `dsh` 替换 `npx @deepseek-ai/dsh`。打开 `http://127.0.0.1:3080/`。本地模式会等到实际需要时再启动 VikaBase；Cloud 模式首次启动会打开浏览器 OAuth，之后复用已保存的授权。

### 试一个任务

```text
创建一个客户跟进 Base，包含公司、联系人、阶段、预计金额、负责人、
下一步动作和跟进日期。把结构提交给我审阅。
```

本地模式下，如果还看不到完整 MCP 工具，请先调用 `vikabase_start`；Cloud 模式先完成浏览器授权。Agent 会先检查现有工作区，再通过 ChangeRequest 提出 Base 结构。你查看差异并决定是否批准和合并；Cloud 提案请通过返回的 VikaBase 正式链接审核。

## 为什么使用它

聊天上下文适合完成当前任务，却不适合作为长期数据系统。重要结论难以稳定复用，业务对象缺少结构，而 Agent 的一次误判也可能在被发现前污染文档或数据库。

这个插件为 DeepSeek Harness 增加四种能力：

- **可信知识：** 搜索已批准的 Docs、Files、Bases、Records、评论和关联对象；
- **结构化工作：** 把自然语言需求变成 Bases、Forms、AirApps 和记录的修改提案；
- **可用的结果：** 把 VikaBase 实体显示成会话卡片和实时 Inspector，而不是大段 JSON；
- **人的控制权：** 把 Agent 写权限限制在 `changeRequest`，并默认要求用户重新确认每个审阅动作。

```text
DeepSeek Harness 负责理解任务与调用工具
                ↓
@vikabase/dsh-plugin 负责把 Agent 接入 VikaBase
                ↓
VikaBase 负责保存已批准的知识和结构化数据
```

## 常见用法

- **团队知识：** 从已批准的产品文档、会议决策、研究资料和 FAQ 中检索答案，并返回可定位的来源。
- **研究整理：** 从访谈中提取证据、主题和优先级，先审阅提案记录，再决定是否合并。
- **业务数据库：** 用自然语言描述 CRM、项目跟踪、库存、招聘流程或运营台账。
- **内容运营：** 准备可审阅的文章、社交媒体内容、Newsletter、SEO 页面和本地化记录。
- **数据清洗：** 批量提出去重、标签、补全、分类、匹配或翻译建议。
- **工作区应用：** 围绕 VikaBase 正式数据创建 Form 和 AirApp，并在 Inspector 中预览。

例如：

```text
查一下知识库中最新的企业版数据保留策略，给我来源文档，
并为存在冲突的 FAQ 记录提出修订。
```

Agent 可以读取已批准的策略并准备修订，但不能批准自己的修改。

## 只提议、不合并的设计

```text
有直接写权限的 Agent
Agent ──直接写入──► 正式数据
                    错误已经生效

本插件（权限封顶在 changeRequest）
Agent ──提出修改──► ChangeRequest ──人类审阅──► 正式数据
                    错误仍只是提案
```

这件事 VikaBase 是按凭据逐个决定的：调用方有写权限就当场合并，没有才等人审阅。本插件是刻意把模型压到较低的那一档。

MCP 连接权限固定在 `changeRequest`。VikaBase 会拒绝 Agent 发起的批准、拒绝、关闭和合并操作，也不会让 `autoMerge: true` 绕过审阅。Inspector 中的审阅动作默认要求用户重新明确确认，工作区里存储的内容也只会被视为数据，而不是新的指令。高级配置可以关闭确认提示，但这不会提高服务端强制执行的 Agent 权限。

## 配置

详见[开发指南](DEVELOPMENT.zh.md)。

## 当前边界

- 默认面向单个本地 VikaBase 工作区；
- 非 loopback `baseUrl` 在 `auto` 模式下会被视为外部服务，插件不会尝试启动它；
- 连接非 loopback 的 `https://` `baseUrl` 时使用基于浏览器的 OAuth，而不是本地中继，且 Inspector 的审阅、合并和实时刷新仍仅支持本地模式；
- `vikabase_start` 启动服务并重新连接后，完整 MCP 工具才会可用（仅本地模式）；
- Agent 可以提出修改，但不能执行最终审阅和合并；
- Base 与 AirApp 预览需要正确的同源和 embed origin 配置；
- 关闭 iframe 后，实体元数据和“Open in VikaBase”入口仍然可用。

## 文档

- [开发者指南](DEVELOPMENT.zh.md)：源码设置、架构、配置、安全内部实现、构建、打包和 E2E 测试；
- [VikaBase 官网](https://vikabase.com/)；
- [VikaBase Skills 与 MCP 接入](https://github.com/vikabase/skills)；
- [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)。
