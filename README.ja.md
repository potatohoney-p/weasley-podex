> **Fork notice:** Weasley Podex is a modified fork of [CLI-JAW](https://github.com/lidge-ai/cli-jaw) by CLI-Jaw Contributors (MIT License), imported from upstream release v2.2.9 (commit [`cfecea6`](https://github.com/lidge-ai/cli-jaw/commit/cfecea60f2af7ba870a89c1fbd271aebc20eacd5), 2026-07-27). The upstream git history was not carried into this repository, and most of the code here is CLI-JAW code. Changes made after the import (renaming, legacy-name migration, and a set of fixes with regression tests) are licensed under Apache-2.0. See [NOTICE](NOTICE), [LICENSES/MIT-CLI-JAW.txt](LICENSES/MIT-CLI-JAW.txt), and [docs/DIFFERENCES_FROM_UPSTREAM.md](docs/DIFFERENCES_FROM_UPSTREAM.md).

<div align="center">

<img src="public/assets/weasley-podex-mark.png" width="180" alt="Weasley Podex 回路ロゴ">

# Weasley Podex

### あなた専用の AI エージェント。2 行でインストール。11 個の AI ランタイムをひとつのダッシュボードに。

[GitHub](https://github.com/potatohoney-p/weasley-podex) · [Website](https://potatohoney-p.github.io/weasley-podex/) · [npm](https://npmjs.com/package/weasley-podex)

[English](README.md) / [한국어](README.ko.md) / [中文](README.zh-CN.md) / **日本語**

</div>

## インストール

<details>
<summary><b>セーフインストール</b> — 既存ユーザー向け、最小限の変更</summary>

```bash
# macOS / Linux
WEASLEY_PODEX_SAFE=1 npm install -g weasley-podex    # skips optional tool/runtime setup
weasley-podex init                              # 準備ができたら対話型セットアップ
```

Windows ユーザーは下の WSL インストール手順を使ってください。ネイティブ PowerShell は Weasley Podex のサポート対象インストール先ではありません。

</details>

```bash
# macOS / Linux / WSL、Node.js 22+ が既にある場合
npm install -g weasley-podex
weasley-podex dashboard
```

これで完了です。**http://localhost:3457** を開けば、あなた専用の AI エージェントが使えます。[Node.js 22+](https://nodejs.org) が必要です。

> **初めてですか？** デフォルトの npm インストールは Weasley Podex の初期化とネイティブ Claude のセットアップを試みます。他の AI CLI は任意です。macOS/Linux で npm インストール時にすべて入れる場合は `WEASLEY_PODEX_INSTALL_CLI_TOOLS=1 npm install -g weasley-podex` を使ってください。Windows では下の WSL インストール手順を使ってください。

> 状態はデフォルトで `~/.weasley/podex` に保存されます。別のホームを使う場合は `WEASLEY_PODEX_HOME` を設定してください。

<details>
<summary><b>macOS ワンクリック</b> — Node.js がない場合はこちら</summary>

```bash
curl -fsSL https://raw.githubusercontent.com/potatohoney-p/weasley-podex/main/scripts/install.sh | bash
source "${ZDOTDIR:-$HOME}/.zshrc" 2>/dev/null || true
bash "$(npm root -g)/weasley-podex/scripts/verify-fresh-install.sh"
```

</details>

<details>
<summary><b>Windows（WSL — Windows Subsystem for Linux）</b> — ゼロからワンクリック</summary>

```powershell
# 1. WSL をインストール（管理者権限の PowerShell）
wsl --install
```

再起動後、**Ubuntu** を開いて：

```bash
# 2. weasley-podex + 全依存関係をインストール
curl -fsSL https://raw.githubusercontent.com/potatohoney-p/weasley-podex/main/scripts/install-wsl.sh | bash
source ~/.bashrc
weasley-podex dashboard
bash "$(npm root -g)/weasley-podex/scripts/verify-fresh-install.sh"
```

Windows PowerShell から WSL 内のコマンドを実行する場合は、WSL profile PATH が読み込まれるよう login shell 経由にしてください:

```powershell
wsl.exe -d Ubuntu -- bash -lc "weasley-podex dashboard"
```

</details>

<details>
<summary><b>Docker</b></summary>

```bash
docker compose up -d       # → http://localhost:3457
```

</details>

---

## Weasley Podex とは

Weasley Podex は、すでに使っている AI コーディング CLI — Pi、Antigravity、AI-E、Claude、Claude E、Codex、Codex App、Cursor、Gemini、Grok、Kiro、OpenCode、Copilot — を**ひとつのアシスタント、ひとつのメモリ、ひとつのダッシュボード**に統合するオープンソースプラットフォームです。

メイン CLI（Boss）が他の CLI を「Employee（従業員）」として呼び出します。アプリを切り替える必要はなく、ひとつの場所から指示できます。

- **API キー不要** — すでに契約中のサブスクリプションで動作
- **トークン課金なし** — 既存の月額料金のまま
- **ローカル実行** — コードがマシンの外に出ることはありません


---

## 認証

ひとつあれば十分です。すでに契約しているサービスを選んでください：

```bash
# 無料オプション（クレジットカード不要）
copilot login        # GitHub Copilot（無料枠あり）
opencode             # OpenCode — 無料モデルあり

# 有料（すでに支払い中の月額サブスクリプション）
claude auth login    # Anthropic Claude Pro 以上
codex login          # OpenAI ChatGPT Pro 以上
cursor-agent login   # Cursor
grok login --oauth   # xAI Grok / Grok Heavy
kiro                 # AWS Kiro (free tier with AWS account)
```

一括チェック：`weasley-podex doctor`

<details>
<summary>weasley-podex doctor の出力例</summary>

```
◆ Weasley Podex Doctor — 13 checks

 ✅ Node.js        v22.15.0
 ✅ Claude CLI      installed
 ✅ Codex CLI       installed
 ✅ Cursor CLI      installed
 ✅ OpenCode CLI    installed
 ✅ Copilot CLI     installed
 ✅ Database        weasley-podex.db OK
 ✅ Skills          32 active, 194 reference
 ✅ MCP（プラグイン）  3 servers configured
 ✅ Memory          structured/ exists
 ✅ Server          port 3457 available
```

</details>

---

## ダッシュボード

ダッシュボードは `http://localhost:3457` で動作するローカル Web アプリのコマンドセンターです。

### インスタンスマネージャー

実行中のすべての AI インスタンスを一覧表示。ワンクリックで起動・停止・再起動。ダッシュボード内でライブ Web UI をプレビューできます。


### カンバンボード

インスタンスカードをレーン（Backlog → Ready → In Progress → Review → Done）にドラッグ。各 AI セッションが何に取り組んでいるかを追跡します。


### 優先度マトリックス

アイゼンハワーマトリックスでタスクとリマインダーを整理。重要なものから処理しましょう。


### ノート

ダッシュボード内のミニ Obsidian。フォルダ、ビジュアル（WYSIWYG）+ ソース + 分割編集、KaTeX（数式レンダリング）、Mermaid（コードとしての図表）、シンタックスハイライト付きコードブロック。


### エージェントステータス

各 AI エンジンの稼働状況と使用量をひと目で確認。


---

## Employee システムの仕組み

コアアイデア：**メインの CLI が他の CLI をワーカーとして呼び出します。**

ひとつの AI（Boss）に話しかけます。専門作業が必要なときは Employee にタスクを分配します — 各 Employee は独自の CLI と独自のモデルで動作します：

```
あなた："フロントエンドのスタイルを直して、API エンドポイントも更新して"

Boss（Claude）が判断中...
  ├── Frontend Employee（OpenCode）にディスパッチ → "dashboard.tsx の CSS グリッドレイアウトを修正"
  ├── Backend Employee（Codex）にディスパッチ     → "/api/users でページネーションメタデータを返すよう更新"
  └── 両方の結果を統合して報告
```

```bash
# 内部的にはこのコマンドひとつ：
weasley-podex dispatch --agent "Frontend" --task "dashboard.tsx の CSS グリッドレイアウトを修正"
```

Employee は設定に登録された他の AI CLI です。それぞれ独自のセッション、モデル、コンテキストを持ちます。Boss が出力をレビューしてからユーザーに提示します。

### Employee vs サブエージェント

これらは別のものです：

| | Employee | サブエージェント |
|---|---|---|
| **概要** | ワーカーとして設定された他の AI CLI（Codex、OpenCode 等） | 単一 CLI 内の並列タスクツール |
| **用途** | 異なるコードベースやドメインにまたがるマルチスペシャリスト | 内部リサーチ、ファイル読み取り、並列分析 |
| **使い方** | `weasley-podex dispatch --agent "Name" --task "..."` | 自動 — CLI が内部的に生成 |

Employee は「Frontend は CSS、Backend は API」用。サブエージェントは「判断する前に 5 ファイルを並列で読む」用。

---

## AI ランタイム

トークン単位の API 課金なし。すでに契約中のサブスクリプションで動作します。

| CLI | デフォルトモデル | 認証 | コスト |
|---|---|---|---|
| **Pi** | `grok-composer-2.5-fast` | Settings profile API key、local proxy、または `PI_CODING_AGENT_BIN` | isolated `PI_CODING_AGENT_DIR` で local/API endpoint を接続する first-class `pi --mode rpc` runtime |
| **Claude** | `claude-opus-4-8` | `claude auth login` | Claude Pro サブスクリプション以上 |
| **Claude E** | `claude-opus-4-8` | underlying `claude auth login` | Claude Pro サブスクリプション以上。6月のサブスク付与枠では推奨 runtime |
| **AI-E** | provider-selected | 選択 provider の認証 | マルチ provider runtime wrapper |
| **Antigravity** | AGY-selected | `agy` 実行時に確認 | `agy -p` 実験的 AGY print-mode runtime。任意の `--model` は capability probe 後、対応時のみ使用（AGY 1.0.12 で確認）。`--conversation` で resume。個別 effort flag はなし |
| **Codex** | `gpt-5.5` | `codex login` | ChatGPT Pro サブスクリプション以上 |
| **Codex App** | `gpt-5.5` | `codex login` | ChatGPT Pro サブスクリプション以上 |
| **Cursor** | `composer-2.5` | `cursor-agent login` または `CURSOR_API_KEY` | Cursor サブスクリプション。quota は auth/status-only |
| **Grok** | `grok-build` | `grok login --oauth` | Grok サブスクリプション；クォータは認証/ステータスのみ |
| **Kiro** | registry-selected | `kiro` | AWS Kiro 無料枠；`kiro-cli chat --no-interactive` runtime |
| **OpenCode** | `opencode-go/kimi-k2.6` | `opencode` | 無料モデルあり |
| **Copilot** | `claude-sonnet-4.6` | `copilot login` | 無料枠あり |

GPT 5.5 と Claude Opus 4.8 は Pro 以上のサブスクリプションで利用できます。6月からサブスクに含まれる Claude 利用枠を使う場合は、`claude-e` runtime を選択してください。

クォータ/ステータスパネルは registry と同じ runtime キーセットを維持します。Wrapper runtime（`ai-e`, `claude-e`, `codex-app`）は underlying provider に委譲し、Pi/AGY/Cursor/Grok/OpenCode のように CLI が quota window を公開しない場合は auth/status-only として表示します。

Web UI のプロバイダーおよびメッセージング表示は、ブランドに依存しない略号 glyph をコードで描画します。サードパーティーのプロバイダー／ソーシャルサービスのロゴ画像はパッケージに同梱しません。

**フォールバックチェーン**：あるエンジンがレートリミットされると、次のエンジンが自動で引き継ぎます。`/fallback [cli1 cli2...]` で設定。

**OpenCode ワイルドカード**：OpenRouter、ローカル LLM（大規模言語モデル）、OpenAI 互換 API など任意のモデルエンドポイントに接続可能。

> エンジン切り替え：`/cli codex`。モデル切り替え：`/model gpt-5.5`。Web、ターミナル、Telegram、Discord のどこからでも可能。

---

## PABCD オーケストレーション（Plan → Audit → Build → Check → Done）

複雑なタスクに対して、Weasley Podex は構造化された 5 段階ワークフローを使用します。すべての遷移にユーザーの承認が必要です — 確認なしでは何も進みません。

```
P (Plan) → A (Audit) → B (Build) → C (Check) → D (Done) → IDLE
   ⛔         ⛔          ⛔         auto        auto
```

| フェーズ | 内容 |
|---|---|
| **P — Plan** | Boss AI が diff レベルの計画を作成。レビューのために停止 |
| **A — Audit** | 読み取り専用ワーカーが計画の実行可能性を検証（import の存在、シグネチャの一致） |
| **B — Build** | Boss が実装。読み取り専用ワーカーが結果を検証 |
| **C — Check** | 型チェック（`tsc --noEmit`）、ドキュメント更新、整合性チェック |
| **D — Done** | 全変更のサマリー。アイドル状態に復帰 |

状態はデータベースに永続化され、再起動後も保持されます。ワーカーはファイルを変更できません — 検証のみ。`weasley-podex orchestrate`、`/orchestrate`、`/pabcd` で開始し、進行中の worklog は `/continue` で明示的に再開します。フェーズ遷移には証拠 attestation が必要です。例: `weasley-podex orchestrate B --attest '{"from":"A","to":"B","did":"<what you did>"}'`（C→D は `checkOutput` と `exitCode` も必要）。Workflow helper slash commands: `/plan`, `/interview`, `/deliberate`, `/planaudit`, `/review`, `/search`, `/goal`, `/goalplan`, `/team`, `/task`, `/fork`, `/gd`。`/plan` は「これは PABCD P」の互換ガイドで、別の計画モードは作りません。`/search <query>` は active search skill にルーティングされます。Bounded automation は `/goal run ...` で表現され、別の `/autopilot` はありません。Durable goal（`/goal <objective>` + `update`/`done`/`cancel`/`pause`/`resume`）は再起動後も保持され、goal 再開は Web/CLI を含む全インターフェースで作業を再実行します。AI `goal pause --agent --audit` は 2 段階監査ゲート（`goal_pause_gate_pending` で自動 continuation を抑制）です。`/gd` は `/goal done --force` の短縮（完了証拠ゲートをバイパス）。`/goal run`（`preflight`/`start`/`stop`/`status`）は preflight を通過する追跡専用 preview で、turn/dispatch 予算を追跡します（強制は今後）。

---

## メモリ

3 つの層がそれぞれ異なるリコール範囲をカバーします。

| 層 | 保存内容 | 動作方式 |
|---|---|---|
| **History Block** | 直近のセッションコンテキスト | 直近 10 セッション、最大 8,000 文字、作業ディレクトリごとにスコープ。プロンプト先頭に注入 |
| **Memory Flush** | 会話から抽出した構造化ナレッジ | 一定ターン（デフォルト 10）後にトリガー。エピソード、日次ログ、セマンティックノートを Markdown で抽出 |
| **Soul + Task Snapshot** | アイデンティティとセマンティック検索 | 核心的な価値観、トーン、境界を定義。全文検索インデックスがプロンプトごとに最大 4 件のセマンティック関連結果を返す |

3 層すべてがシステムプロンプトに自動注入されます。メモリの検索：

```bash
weasley-podex memory search "API の認証はどう設定した？"
```

---

## スキル

Weasley Podex は監査可能な小規模コアスキルを同梱し、インストール済み Codex 環境または指定した信頼済みリポジトリから追加スキルを取り込めます。

| カテゴリ | 同梱スキル | 対応範囲 |
|---|---|---|
| **開発** | `dev`, `dev-pabcd` | 安全な実装と構造化された PABCD デリバリー |
| **自動化** | `browser`, `web-ai` | ブラウザと認証済み Web AI ワークフロー |
| **オーケストレーション** | `goal`, `search`, `memory` | 継続目標、根拠付き検索、永続メモリ |
| **ビジュアライゼーション** | `diagram` | チャット内で SVG ダイアグラム、チャート、インタラクティブ図をレンダリング |

同梱リファレンススキルは `skills_ref/` にあり、オンデマンドで有効化されます。取り込んだスキルはユーザーのランタイムホームだけに保存されます。

```bash
weasley-podex skill install <name>    # リファレンススキルをアクティブ化
weasley-podex skill list              # 利用可能なスキルを表示
```

---

## ブラウザ & デスクトップ自動化

| 機能 | 動作方式 |
|---|---|
| **Chrome DevTools Protocol** | ナビゲーション、クリック、入力、スクリーンショット、JS 実行、スクロール、キー入力 — Chrome のリモートコントロール |
| **Vision-click** | 画面をスクリーンショット → AI がターゲット座標を抽出 → クリック。`weasley-podex browser vision-click "Login button"` |
| **Computer Use** | Codex Computer Use によるデスクトップアプリ自動化。Safari で localhost にアクセスすれば Codex アプリのように動作 |
| **Web-AI ベンダー** | `weasley-podex browser web-ai --vendor chatgpt\|gemini\|grok` — セッションライフサイクル、診断、ソース監査、ChatGPT code-mode zip 回収サポート |
| **Diagram スキル** | SVG ダイアグラムとインタラクティブなビジュアライゼーションを生成し、チャット内にインラインレンダリング |

Computer Use で Finder、Safari、システム設定、Xcode など、あらゆる macOS アプリを自然言語で操作できます。

---

## メッセージング

### Telegram

```
📱 Telegram ←→ ◆ Weasley Podex ←→ 🤖 AI Engines
```

テキストチャット、音声メッセージ（マルチプロバイダ STT — 音声をテキストに自動変換）、ファイル/写真アップロード、スラッシュコマンド（51 件登録; workflow helper: `/plan`, `/interview`, `/review`, `/search`, `/goal`, `/orchestrate`, `/task`, `/fork`, `/gd`; CLI/Web 動的 `/skill:<id>`）、フォーラムトピックルーティングと **Dashboard Telegram Hub**（`/setthread`, `/threads`, `/hubhelp`、Manager UI でトピックごとの `model`/`systemPrompt` override）、スケジュールタスク（`every`/`cron` heartbeat）結果の自動配信。

<details>
<summary>セットアップ（3 ステップ）</summary>

1. [@BotFather](https://t.me/BotFather) にメッセージ → `/newbot` → トークンをコピー
2. `weasley-podex init --telegram-token YOUR_TOKEN` または Web UI 設定から
3. Bot に何かメッセージを送信。Chat ID は初回メッセージ時に自動保存

</details>

### Discord

Telegram と同等の機能 — テキスト、ファイル、コマンド。チャンネル/スレッドルーティング、正規 `/api/channel/send`、エージェント結果ブロードキャストフォワーダー。Web UI 設定で構成。

### 音声 & STT

音声入力は Web（マイクボタン）、Telegram（音声メッセージ）、Discord で動作します。プロバイダ：OpenAI 互換、Google Vertex AI、任意のカスタムエンドポイント。

---

## MCP（Model Context Protocol）

[MCP](https://modelcontextprotocol.io) は AI ツールが機能を共有するための標準です — AI エージェント向けのプラグインのようなものです。Weasley Podex はすべてのエンジンの MCP 設定を 1 ファイルで管理します。

```bash
weasley-podex mcp install @upstash/context7-mcp
# → Claude、Codex、Gemini、OpenCode、Copilot、Antigravity の設定ファイルに同期
```

複数の JSON ファイルを個別に編集する必要はありません。一度インストールすれば MCP 対応エンジンすべてに反映されます。Grok CLI は標準ランタイムですが、Grok 側に互換 MCP 設定面が確認されるまで MCP 同期対象とは表記しません。Antigravity MCP sync は `agy` runtime registry entry とは別の config target です。

```bash
weasley-podex mcp sync       # 手動編集後の再同期
```

---

## CLI コマンド

```bash
# コア
weasley-podex dashboard                     # マネージャーダッシュボードを起動
weasley-podex serve                         # サーバー起動（http://localhost:3457）
weasley-podex chat                          # ターミナルチャット UI
weasley-podex doctor                        # 12 項目の診断

# インスタンス
weasley-podex clone ~/project               # 新しいディレクトリにインスタンスを複製
weasley-podex --home ~/project serve --port 3458  # 2 つ目のインスタンスを起動
weasley-podex service install               # OS 起動時の自動スタート

# AI & オーケストレーション
weasley-podex dispatch --agent "Backend" --task "..."  # Employee をディスパッチ
weasley-podex orchestrate                   # PABCD ワークフローの開始/制御

# スキル & MCP
weasley-podex skill install <name>          # スキルをアクティブ化
weasley-podex skill list                    # 利用可能なスキルを表示
weasley-podex mcp install <package>         # MCP をインストール → MCP 対応エンジンに同期
weasley-podex mcp sync                      # MCP 設定の再同期

# メモリ
weasley-podex memory search <query>         # 全メモリ層を横断検索
weasley-podex memory save <file> <content>  # 構造化メモリに保存

# ブラウザ
weasley-podex browser start                 # Chrome 自動化を起動
weasley-podex browser fetch "https://example.com" --json --trace  # 適応型 URL リーダー
weasley-podex browser snapshot              # ページ状態をキャプチャ
weasley-podex browser vision-click "Login"  # AI ベースのクリック

# メンテナンス
weasley-podex reset                         # フルリセット
```

---

## マルチインスタンス

設定、メモリ、データベースがそれぞれ独立した分離インスタンスを実行：

```bash
weasley-podex clone ~/my-project
weasley-podex --home ~/my-project serve --port 3458
```

各インスタンスは完全に独立 — 作業ディレクトリ、メモリ、MCP 設定すべて別々。マネージャーダッシュボードからすべて確認できます。

---

## 開発

```bash
npm run build          # tsc → dist/
npm run build:frontend # vite → public/dist/
npm run dev            # tsx server.ts（ホットリロード）
npm test               # programmatic node:test driver (tests/run.mts, isolation:'process')
npm run gate:all       # リリース/ドキュメント整合性ゲート
bash structure/check-doc-drift.sh
```

アーキテクチャ詳細：[ARCHITECTURE.md](https://github.com/potatohoney-p/weasley-podex/blob/main/docs/ARCHITECTURE.md) · [テストソース](https://github.com/potatohoney-p/weasley-podex/tree/main/tests) · [内部構造ドキュメント](https://github.com/potatohoney-p/weasley-podex/tree/main/structure)

---

## 比較

| | Weasley Podex 2.0 | Hermes Agent | Claude Code |
|---|---|---|---|
| **モデルアクセス** | Pi、Antigravity、AI-E、Claude、Claude E、Codex、Codex App、Cursor、Gemini、Grok、Kiro、OpenCode、Copilot — ベンダー/ネイティブ認証経由 | API キー（OpenRouter 200+、Nous Portal） | Anthropic のみ |
| **コストモデル** | 契約済みの月額サブスクリプション | トークン単位の API 課金 | Anthropic サブスクリプション |
| **メイン UI** | マネージャーダッシュボード + Web アプリ + Mac アプリ + ターミナル UI | ターミナルのみ | CLI + IDE プラグイン |
| **ダッシュボード** | マルチインスタンスマネージャー、カンバン、ノートワークスペース | なし | なし |
| **メッセージング** | Telegram（音声）+ Discord | Telegram/Discord/Slack/WhatsApp/Signal | なし |
| **メモリ** | 3 層（History/Flush/Soul）+ 全文検索 | Self-improving loop + Honcho | ファイルベース自動メモリ |
| **マルチエージェント** | Employee システム（他 CLI のディスパッチ）+ PABCD | サブエージェント生成 | Task ツール |
| **ブラウザ自動化** | Chrome DevTools + vision-click + Computer Use | 限定的 | MCP 経由 |
| **実行環境** | ローカル + Docker | ローカル/Docker/SSH/Daytona/Modal | ローカル |
| **スキル** | 監査済みコア + ローカル/信頼済みインポート | 自己生成 + agentskills.io | ユーザー設定 |
| **多言語対応** | 英語、韓国語、中国語、日本語 | 英語 | 英語 |

---

## トラブルシューティング

| 症状 | 対処 |
|---|---|
| `weasley-podex: command not found` | `npm install -g weasley-podex` を再実行。macOS/Linux/WSL では `~/.local/bin` または `npm prefix -g` + `/bin` が `$PATH` に含まれているか確認。Windows PowerShell からは `wsl.exe -d Ubuntu -- bash -lc "weasley-podex dashboard"` のように WSL login shell 経由で実行 |
| `Error: node version` | Node.js 22+ にアップグレード：`nvm install 22` |
| `NODE_MODULE_VERSION` mismatch | `npm run ensure:native`（ネイティブモジュールの自動リビルド） |
| `EADDRINUSE: port 3457` | 別のインスタンスが起動中。`--port 3458` で回避 |
| Telegram / Discord 認証失敗 | `weasley-podex doctor` を実行してから `weasley-podex serve` を再起動 |
| ブラウザコマンドが動かない | Chrome/Chromium をインストールし、`weasley-podex browser start` を先に実行 |
| Employee ディスパッチがハング | Employee CLI が認証済みか確認（`weasley-podex doctor`） |
| Computer Use が動かない | macOS のみ。Codex CLI が必要。システム設定で Automation 権限を確認 |

---

## コントリビュート

1. `dev` から Fork してブランチを作成
2. `npm run build && npm test`
3. PR を送信

## License

Code derived from [CLI-JAW](https://github.com/lidge-ai/cli-jaw) is under the MIT License (Copyright (c) 2026 CLI-Jaw Contributors); see [LICENSES/MIT-CLI-JAW.txt](LICENSES/MIT-CLI-JAW.txt). Changes made in this repository after the import are under the Apache License 2.0; see [LICENSE](LICENSE) and [NOTICE](NOTICE).
