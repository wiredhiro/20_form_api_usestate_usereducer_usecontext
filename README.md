# React Hooks フォーム & API連携 サンプル

React Hooksの`useState`、`useReducer`、`useContext`を組み合わせて、フォーム送信とAPI連携を実装するサンプルアプリケーションです。

## 学習ポイント

| Hook | 用途 |
|------|------|
| `useState` | フォーム入力値の管理 |
| `useReducer` | API送信ステータス（idle/loading/success/error）の管理 |
| `useContext` | コンポーネント間での状態共有 |

## 機能

- テキスト入力フォーム
- 送信ボタン（送信中は無効化）
- 送信状態の表示（送信中... / 成功 / エラー）
- ダミーAPI（1秒後に成功応答をシミュレート）

## コンポーネント構成

```
App
└── StatusProvider (useReducer + Context)
    └── MyForm (useState + useContext)
```

- **StatusProvider**: `useReducer`で状態管理し、Contextで子コンポーネントに提供
- **MyForm**: フォーム入力とAPI送信を処理

## 状態遷移

```
idle → loading → success
              └→ error
```

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm start
```

http://localhost:3000 で確認できます。

## 技術スタック

- React 18.3.1
- TypeScript 4.9.5
- Create React App
