# 少林寺拳法部 追いコン 2026

草津温泉と軽井沢を巡る2日間の旅のWebサイトです。

## 🚀 デプロイ方法（GitHub Pages）

### 1. GitHubリポジトリを作成

1. GitHubにログインし、新しいリポジトリを作成
2. リポジトリ名は任意（例: `shorinji-oikon-2026`）
3. Public（公開）に設定

### 2. ファイルをアップロード

```bash
# リポジトリをクローン
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME

# ファイルをコピー
# このプロジェクトの全ファイルをリポジトリにコピー

# Git にコミット
git add .
git commit -m "Initial commit"
git push origin main
```

### 3. GitHub Pages を有効化

1. リポジトリの「Settings」タブを開く
2. 左サイドバーの「Pages」をクリック
3. Source で「Deploy from a branch」を選択
4. Branch で「main」を選択し、「/（root）」を選択
5. 「Save」をクリック

数分後、以下のURLでサイトが公開されます：
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

## 📁 ファイル構成

```
shorinji-oikon/
├── index.html           # トップページ（スケジュール統合）
├── kusatsu.html         # 草津温泉紹介
├── karuizawa.html       # 軽井沢紹介
├── lodge.html           # 宿舎ページ
├── cars.html            # 配車ページ
├── info.html            # Informationページ
├── assets/
│   ├── style.css        # スタイルシート
│   ├── script.js        # JavaScript
│   └── images/          # 画像フォルダ
│       ├── hero.jpg
│       ├── kusatsu-map.jpg
│       ├── karuizawa-map.jpg
│       ├── lodge-map.jpg
│       ├── bbq.jpg
│       └── (その他の画像)
└── README.md
```

## 🖼️ 画像の準備

以下の画像を `assets/images/` フォルダに配置してください：

### 必須画像
- `hero.jpg` - トップページのヒーロー背景
- `kusatsu-map.jpg` - 草津温泉の地図
- `karuizawa-map.jpg` - 軽井沢の地図
- `lodge-map.jpg` - 宿舎の全体図
- `lodge-hero.jpg` - 宿舎ページのヘッダー背景
- `bbq.jpg` - BBQのイメージ画像
- `cars-hero.jpg` - 配車ページのヘッダー背景
- `info-hero.jpg` - Informationページのヘッダー背景

### スポット画像（草津）
- `yubatake.jpg` - 湯畑
- `sainokawara.jpg` - 西の河原公園
- `netsunoyu.jpg` - 熱乃湯
- `kosenji.jpg` - 光泉寺
- `yujihiroba.jpg` - 湯路広場
- `bus-terminal.jpg` - バスターミナル

### スポット画像（軽井沢）
- `kyu-ginza.jpg` - 旧軽井沢銀座
- `kumoba.jpg` - 雲場池
- `shaw-house.jpg` - ショーハウス記念館
- `station.jpg` - 軽井沢駅
- `prince-plaza.jpg` - プリンスショッピングプラザ
- `yagasaki.jpg` - 矢ヶ崎公園
- `harunire.jpg` - ハルニレテラス
- `stone-church.jpg` - 石の教会
- `kogen-church.jpg` - 軽井沢高原教会
- `tombonoyu.jpg` - トンボの湯

### 画像がない場合
画像がなくても動作しますが、プレースホルダーが表示されます。
フリー素材サイトから適切な画像をダウンロードすることをお勧めします。

**推奨サイト：**
- Unsplash (https://unsplash.com/)
- Pixabay (https://pixabay.com/)
- Pexels (https://www.pexels.com/)

## 🔐 管理機能

### ログイン
- ページ右下の「🔒 Login」ボタンをクリック
- パスワード: `shorinji2026`

### 編集モード
ログイン後、画面下部に編集パネルが表示されます。
- 「画像一覧を変更」ボタンで画像を差し替え可能
- 変更した画像はブラウザのローカルストレージに保存されます

### パスワード変更
`assets/script.js` の以下の行を編集：
```javascript
const PASSWORD = 'shorinji2026';  // ← ここを変更
```

## 📝 コンテンツの編集

### HTMLの編集
各HTMLファイルを直接編集してください。
- テキスト内容
- スケジュール
- メンバー名
- 連絡先情報

### スタイルのカスタマイズ
`assets/style.css` を編集：
```css
/* メインカラーの変更 */
#e74c3c → 好きな色のカラーコード
```

## 🌐 レスポンシブ対応

以下のデバイスに対応：
- スマートフォン（〜480px）
- タブレット（481px〜768px）
- PC（769px〜）

## 📱 モバイルメニュー

画面幅768px以下でハンバーガーメニューが表示されます。

## ⚙️ カスタマイズ

### リンクの追加・変更
スポットカードの `data-link` 属性を編集：
```html
<div class="spot-card" data-link="https://example.com">
```

### 配車メンバーの変更
`cars.html` のリストを編集してください。

### スケジュールの変更
`index.html` のテーブルを編集してください。

## 🐛 トラブルシューティング

### サイトが表示されない
1. GitHub Pagesの設定を確認
2. `index.html` がルートディレクトリにあることを確認
3. ブラウザのキャッシュをクリア

### 画像が表示されない
1. 画像ファイルのパスを確認
2. ファイル名の大文字小文字を確認
3. 画像形式が `.jpg`, `.png` などであることを確認

### レイアウトが崩れる
1. ブラウザのデベロッパーツールでエラーを確認
2. CSSファイルのパスを確認
3. ブラウザのキャッシュをクリア

## 📧 お問い合わせ

技術的な質問や不具合報告は、GitHubのIssuesでお願いします。

## 📄 ライセンス

このプロジェクトは少林寺拳法部の内部利用を目的としています。

---

**楽しい追いコンになりますように！🎉**
