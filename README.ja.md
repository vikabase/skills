# VikaBase スキルとプラグイン

[English](./README.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | **日本語**

[VikaBase](https://vikabase.com) にエージェントを接続すると、レコードの検索、変更リクエストの提出、ワークスペースアプリの作成ができます。目的に合わせて 7 つのスキルから選ぶか、お使いのクライアント用プラグインをインストールしてください。

## インストール

### `skills`（Claude Code、Cursor、Codex など、継続的に更新）

```bash
npx skills add vikabase/skills
```

ワークスペースの操作とアプリの作成に必要な 2 つのスキルだけを選ぶ場合は、次のコマンドを使います。

```bash
npx skills add vikabase/skills --skill vikabase vikabase-app-creator
```

初回接続時は[セットアップガイド](https://vikabase.com/SETUP_SKILL.md)を参照してください。

### Agent Plugins v1（ポータブルパッケージ）

リポジトリのルートは [Agent Plugins Specification v1.0.0](https://agent-plugins.org/) に準拠します。
`plugin.json` はポータブルマニフェスト、`skills/` は Agent Skills、`mcp.json` はホスト型
Streamable HTTP MCP サーバーの標準設定です。Agent Plugins 形式をサポートするクライアントは、
このリポジトリのルートをインストールまたは読み込めます。

Agent Plugins v1 では OAuth と認証情報の管理はクライアント側の責任です。既存の Claude Code と
Codex パッケージは、それぞれ専用のブラウザー OAuth 動作を維持します。互換性対応表と検証方法は
[`docs/agent-plugins.md`](./docs/agent-plugins.md) を参照してください。

### Claude Code プラグイン

```bash
claude plugin marketplace add https://github.com/vikabase/skills.git
claude plugin install vikabase@vikabase
claude mcp login plugin:vikabase:vikabase
```

Claude Code プラグインはブラウザー OAuth で `https://vikabase.com/api/mcp` に接続し、同梱
サーバーは `plugin:vikabase:vikabase` として名前空間化されます。インストールとログイン後は
新しい会話を開始してください。完全な手順は
[`docs/claude-code-install.md`](./docs/claude-code-install.md) を参照してください。

### Codex プラグイン

```bash
codex plugin marketplace add vikabase/skills
codex plugin add vikabase@vikabase
codex mcp login vikabase
```

Codex プラグインはブラウザーの OAuth 認証で `https://vikabase.com/api/mcp` に接続します。API キーの入力は不要です。

プラグインのインストールと MCP の認証は別々の状態です。ブラウザーに
`Authentication complete` と表示されたら、VikaBase タスクを始める前に保存済みの接続を
確認してください。

```bash
codex mcp list
```

`vikabase` の行の `Auth` は `OAuth` と表示される必要があります。まだ `Not logged in`
と表示される場合は、`codex mcp login vikabase` をもう一度実行し、そのコマンドが動作している
間に新しく開いたブラウザータブで認証を完了してください。ログインに成功したら、新しい Codex
タスクを開始して、認証済みのツールカタログを読み込ませてください。

### WorkBuddy コネクタ

[コネクタパッケージ](./workbuddy/)は WorkBuddy 4.24.0 以降に対応しています。マーケットに VikaBase が表示される場合は、そこからインストールしてブラウザーで認可してください。OAuth トークンは WorkBuddy がクラウドで管理します。マーケットへの掲載には別途審査が必要です。

### Doubao Work ネイティブプラグイン

[`doubao/`](./doubao/) は VikaBase MCP 接続と共通の `vikabase` Skill をまとめたパッケージです。
標準 MCP OAuth を使用します。Doubao Work アカウントで利用できるプラグイン入口からインストールし、
ブラウザーで認可してください。インストールと認可は別の手順です。
[パッケージガイド](./doubao/README.md)に ZIP の構成と確認項目を記載しています。
パッケージ検証と、実際のクライアントへの導入・プラットフォーム審査は分けて確認します。

### その他のクライアントと連携

各ディレクトリで導入方法と更新手順を確認してください。OAuth の検証とマーケット掲載の審査は別の手順です。

| プラットフォーム | パッケージと設定 |
| --- | --- |
| Gemini CLI | [gemini/](./gemini/) · 拡張機能 |
| Antigravity CLI | [antigravity/](./antigravity/) · マニフェストと MCP 設定 |
| Cursor | [cursor/](./cursor/) · Agent Plugin |
| Grok Build | [grok/](./grok/) · ネイティブプラグイン |
| Kimi Code / Work | [kimi/](./kimi/) · インポート前に Work アカウントの権限を確認 |
| Kiro | [kiro/](./kiro/) · Agent Plugins |
| Copilot CLI | [copilot/](./copilot/) · 同梱のマーケットプレイス |
| Perplexity Computer | [perplexity/](./perplexity/) · ZIP または GitHub からインポート |
| MiniMax Code | [minimax/](./minimax/) · CLI スキル。MCP は別途設定が必要 |
| Base44 | [base44/](./base44/) · OpenAPI と同期関数を含むプロジェクト連携キット |
| DeepSeek Harness | [dsh-plugin/](./dsh-plugin/) · プラグインパッケージ |
| OpenClaw | [openclaw/](./openclaw/) · プラグインのマニフェストとエントリーポイント |
| その他の連携 | [Junie](./junie/) · [Pi](./pi/) · [Paseo](./paseo/) · [Hermes](./hermes/) |
| カタログ草案 | [OpenHands](./openhands/) · [Agent Zero](./agent-zero/) |

### MCP（MCP 対応の任意のエージェント）

Streamable HTTP のエンドポイントに `https://vikabase.com/api/mcp` を指定し、ブラウザーで OAuth 認証を行います。自動処理では環境変数から API キーを読み取り、`Authorization: Bearer $VIKABASE_API_KEY` ヘッダーを設定できます。

プラグインを使わずに Codex に MCP サーバーを直接追加する場合は次のように実行します。

```bash
codex mcp add vikabase --url https://vikabase.com/api/mcp
codex mcp login vikabase
```

次の 4 つの設定はすべて同じクラウドのエンドポイントを使用します。

[Agent Plugins v1](./mcp.json) · [MCP](./.mcp.json) · [Claude Code](./claude/.mcp.json) · [Codex](./plugins/vikabase/.mcp.json)

汎用スキル `vikabase` には CLI と curl の使い方を記載しています。`vikabase-cli` の認証情報の既定の保存先は `~/.vikabase-cli/.env` です。Claude Code と Codex のプラグインはそれぞれ OAuth で MCP に接続します。

## スキル

| スキル | 機能 |
| --- | --- |
| [`vikabase`](./skills/vikabase/SKILL.md) | HTTP 経由で VikaBase ワークスペースを操作します。Base とレコードの一覧取得、ChangeRequest の提案、承認済み変更のマージを行います。CLI / API / MCP の完全なリファレンスです。 |
| [`vikabase-ops`](./skills/vikabase-ops/SKILL.md) | ワークスペースの日々の運用——作成前の重複チェック、スキーマ優先の書き込み、添付して全文検索可能にするファイリング、監査とクリーンアップ——を、読み取り優先と、実際に書き込まれた結果の確認という規律で行います。 |
| [`vikabase-app-creator`](./skills/vikabase-app-creator/SKILL.md) | 製品アイデアを、ネイティブリソース、制限されたデータアクセス、レビュー可能な AirApp を備えた完全な VikaBase ワークスペースアプリに変換します。 |
| [`vikabase-template-creator`](./skills/vikabase-template-creator/SKILL.md) | ワークスペースアプリから再利用可能なテンプレートを作成し、提出前に内容を検証します。 |
| [`vikabase-app-package-creator`](./skills/vikabase-app-package-creator/SKILL.md) | `vikabase-app-creator` の別名。既存の AirApp をインストール可能なパッケージにするための入口です。 |
| [`vikabase-package-creator`](./skills/vikabase-package-creator/SKILL.md) | `vikabase-app-creator` の別名。VikaBase パッケージ（マニフェスト、内容、バージョニング）を作成するための入口です。 |
| [`vikabase-skill-creator`](./skills/vikabase-skill-creator/SKILL.md) | `vikabase-app-creator` の別名。VikaBase スキルを作成し、インストール用にパッケージングするための入口です。 |

> **テンプレートについて**　テンプレート作成スキルはこのリポジトリに含まれます。テンプレートカタログとカバー画像生成ツールはまだ公開されていません。

## リポジトリ構成

この 1 つのリポジトリが、上記すべてのインストール方法に対応します。

```
plugin.json                           Agent Plugins v1 ポータブルマニフェスト
mcp.json                              Agent Plugins v1 ホスト型 MCP 設定
skills/vikabase/SKILL.md              ローカルおよび一般用途エージェント向けの正規スキル
skills/vikabase-ops/SKILL.md          ワークスペースの日常運用
skills/vikabase-app-creator/SKILL.md  VikaBase ワークスペースと AirApp の作成ガイド
skills/vikabase-template-creator/     テンプレートの作成と検証
.claude-plugin/marketplace.json       Claude Code マーケットプレイス一覧
claude/.claude-plugin/plugin.json     Claude Code プラグインマニフェスト
claude/.mcp.json                      Claude Code 用ホスト型 OAuth MCP 設定
claude/skills/vikabase/SKILL.md       Claude 専用 MCP 優先接続ガイド
claude/skills/vikabase-app-creator/   共有アプリ作成スキルへのシンボリックリンク
.agents/plugins/marketplace.json      Codex マーケットプレイス一覧
plugins/vikabase/.codex-plugin/plugin.json   Codex プラグインマニフェスト
plugins/vikabase/.mcp.json                   Codex 用ホスト型 OAuth MCP 設定
plugins/vikabase/skills/vikabase/SKILL.md    Codex ではスキルをプラグインディレクトリ内に配置
                                             （厳選プロファイル向け MCP 優先ガイド）
plugins/vikabase/skills/vikabase-app-creator/SKILL.md
                                             VikaBase 依存スキルとともに同梱されるアプリ作成スキル
plugins/vikabase/assets/                     Codex に同梱されるアイコンとライト/ダークロゴ
workbuddy/                            WorkBuddy コネクタパッケージ（メタデータ + server-side OAuth 宣言、MCP 設定、生成された skill）
.mcp.json                             汎用クライアント向けクラウド MCP 設定
server.json                           MCP Registry マニフェスト (vikabase.com/api/mcp)
scripts/validate-agent-plugin.mjs     ポータブル形式とクライアントパッケージの互換性検証
```

> **ホスト固有スキルが必要な理由：** Claude Code はサーバーを
> `plugin:vikabase:vikabase` として名前空間化し、Codex は `vikabase` を使用します。どちらも
> ローカル shell 設定ではなくホスト型 OAuth を使い、共有アプリ作成スキルは接続動作を各ホストの
> MCP 優先スキルに委譲します。

## リリースメタデータの検証

メンテナーは Node.js 22 以降と Python 3 を使い、プラグインの構成と JSON の重複キーを検証します。プラグインの利用に Python は不要です。

```bash
node --test scripts/strict-json.test.mjs
node scripts/validate-agent-plugin.mjs
```

## OpenAI Plugin Directory への公開

OpenAI Plugin Directory と MCP Registry は別々のリリース経路です。プラットフォームへの申請、
ドメイン検証、レビュアーアクセス、テストプロンプト、本番環境のスモークチェックについては、
[`docs/openai-plugin-submission.md`](./docs/openai-plugin-submission.md) を参照してください。

## 公式 MCP Registry への公開

```bash
brew install mcp-publisher
mcp-publisher login dns --domain vikabase.com --private-key "$MCP_PRIVATE_KEY"
mcp-publisher publish
```

MCP Registry の更新を公開する場合にのみ `server.json` の `version` を上げてください。
GitHub マーケットプレイスのリリースでは、Codex プラグインマニフェストのバージョンを
個別に上げてください。

## プライバシーとサポート

クラウドの MCP サービスは、アクセスを許可したワークスペースのデータを処理します。OAuth の認証情報はクライアントが管理します。詳しくは [VikaBase プライバシーポリシー](https://vikabase.com/privacy-policy)をご覧ください。

インストールや接続に問題がある場合は、認証情報や非公開データを取り除いてから [Issue を作成](https://github.com/vikabase/skills/issues)してください。

[MIT License](./LICENSE)
