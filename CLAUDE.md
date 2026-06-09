# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

**quiz-app** — 一般常識クイズアプリ

技術スタック: HTML / CSS / JavaScript（バニラ、フレームワーク・ビルドツールなし）

## 開発・実行方法

ビルドツールや依存パッケージはなし。ブラウザで直接 `index.html` を開くか、ローカルサーバーで起動する。

```bash
# Python でシンプルなローカルサーバーを立ち上げる場合
python -m http.server 8080
# → http://localhost:8080 をブラウザで開く
```

## アーキテクチャ方針

- **単一ページアプリ (SPA ライク)**: `index.html` 1枚にすべての画面（スタート・問題・結果）を持ち、JavaScript で表示/非表示を切り替える。
- **クイズデータ**: 問題・選択肢・正解は JavaScript オブジェクト配列として管理する（外部 API には依存しない）。
- **状態管理**: グローバルな JavaScript 変数でスコア・現在の問題インデックス・回答履歴を保持する。
- **スタイル**: CSS は外部ファイル（`style.css`）に集約し、JavaScript からクラスの付け替えで UI 状態を制御する。
