# 旅行手記

這是互動式 3D 紙雕旅行路書的靜態網站。每一趟旅程放在獨立資料夾，建置後的成品放在 `docs/`，可由 GitHub Pages 直接從 `main / docs` 發佈。

## 目前收錄

- [`kyoto-ep1/`](./kyoto-ep1/)：EP1 京都文化之旅（2027/1/16–1/17，兩天一夜，12 個站點）
- 線上頁面：發佈後開啟 `/kyoto-ep1/`

## 本機預覽

```bash
cd kyoto-ep1
npm install
npm run dev
```

建置並更新 GitHub Pages 成品：

```bash
cd kyoto-ep1
npm install
npm run build
rm -rf ../docs/kyoto-ep1
mkdir -p ../docs/kyoto-ep1
cp -R dist/. ../docs/kyoto-ep1/
```

`kyoto-ep1/vite.config.js` 使用 `base: './'`，所以成品可放在 `https://<帳號>.github.io/travel-roadbook/kyoto-ep1/` 這類子路徑。

## 之後新增旅程

1. 複製一趟已完成的 Vite 專案，放到與 `kyoto-ep1/` 同層的新資料夾，例如 `arima-ep2/`。
2. 更新該資料夾的 `src/data/trip.json` 與 `src/data/scene.json`。
3. 建置後把靜態檔放到 `docs/<旅程資料夾>/`。
4. 在 `docs/index.html` 加上對應連結。

請保持 `node_modules/` 不要提交。
