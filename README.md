# 縦型シューティングゲーム (TypeScript + React + Storybook)

React 18とTypeScriptで構築された縦スクロールシューティングゲームです。機能別のモジュラーアーキテクチャを採用しています。

## デモプレイ
https://yunbow.github.io/react-game-shooting/demo/

## 主要機能

### 操作方法
- **矢印キー**: プレイヤー移動
- **スペースキー**: 弾を発射

### ゲーム内容
- プレイヤー操作: 矢印キーで移動、スペースキーで弾発射
- 敵の自動生成と攻撃
- 衝突判定システム
- スコア・ライフシステム
- ゲームオーバー・再スタート機能
- 日本語UI

## 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - プログラミング言語
- **Storybook 7** - コンポーネント開発・ドキュメント
- **CSS Modules** - スタイリング
- **Vite** - ビルドツール

## プロジェクト構造

```
src/
├── features/                   # 機能別モジュール
│   └── shooting-game/          # シューティングゲーム機能
│       ├── components/         # 機能専用コンポーネント
│       │   ├── Player/         # プレイヤーコンポーネント
│       │   ├── Enemy/          # 敵コンポーネント
│       │   ├── Bullet/         # 弾コンポーネント
│       │   ├── GameUI/         # ゲームUI（スコア・ライフ表示）
│       │   ├── GameOver/       # ゲームオーバー画面
│       │   └── StartScreen/    # スタート画面
│       ├── ShootingGame/       # 機能ルートコンポーネント
│       ├── useKeyboard.ts      # キーボード入力管理フック
│       ├── useGameState.ts     # ゲーム状態管理フック
│       ├── useGameLoop.ts      # ゲームループ制御フック
│       ├── collision.ts        # 衝突判定ロジック
│       ├── gameLogic.ts        # ゲームロジック
│       └── types.ts            # 機能固有の型定義
├── components/                 # 共通UIコンポーネント（現在は空）
├── stories/                    # Storybook用ストーリー
├── Config.ts                   # ゲーム設定値
├── App.tsx                     # メインアプリ
└── main.tsx                    # エントリーポイント
```

## スクリプト

```bash
# セットアップ
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview

# Storybook起動
npm run storybook

# Storybook ビルド
npm run build-storybook
```

## ライセンス

MIT License