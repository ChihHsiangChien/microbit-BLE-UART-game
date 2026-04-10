# micro:bit 體感遊戲控制中心 (BLE & Serial)

這是一個結合 **micro:bit** 硬體感測器與瀏覽器 API（**Web Bluetooth** & **Web Serial**）的互動專案。使用者可以透過 micro:bit 的加速度計、傾斜角度來操控網頁中的應用程式。

## 📁 檔案結構 (整理後)

```text
microbit-BLE-UART-game/
├── index.html                  # 專案入口主控面板 (Dashboard)
├── README.md                   # 專案說明文件
├── firmware/                   # micro:bit MakeCode 原始碼 (.js)
│   ├── accel-to-ble.js         # [BLE] 發送三軸加速度 (X,Y,Z)
│   ├── pitch-roll-to-ble.js    # [BLE] 發送傾斜角度 (P,R)
│   ├── button-to-ble.js        # [BLE] 發送按鈕狀態
│   └── accel-to-serial.js      # [Serial] 透過 USB 發送加速度數據
└── web/                        # 網頁端應用程式
    ├── racing-car-v3.html      # [BLE] 體感賽車 3.0 (經典避障)
    ├── racing-car-v4.html      # [BLE] 體感賽車 4.0 (流暢進階版)
    ├── particle.html           # [BLE] 3D 粒子星雲 (Three.js)
    ├── web-audio.html          # [Serial] Web Audio 即時合成器
    ├── music-player.html       # [Serial] 體感樂器 (小提琴與小鼓)
    ├── ble-monitor.html        # [BLE] UART 數據監控工具
    └── archive/                # 舊版本備份
```

## 🛠️ 使用步驟

### 第一步：準備 micro:bit
1. 前往 [Microsoft MakeCode for micro:bit](https://makecode.microbit.org/)。
2. 建立新專案，並點選「擴展」搜尋 **Bluetooth**，並安裝相關擴展。
3. **重要設定**：點選右上角齒輪 ⚙️ -> 專案設定，並按照下圖進行配置。
   - **No Pairing Required**：打勾 (開啟)
   - **Disable Bluetooth Event Service**：打勾 (開啟)

![micro:bit 藍牙設定](images/microbitBLEsetting.png)

4. 將 `firmware/` 資料夾中適合的腳本內容複製並貼上到 MakeCode 的 JavaScript 視窗中。
5. 將程式燒錄到您的 micro:bit 中。

### 第二步：開啟網頁
1. 使用具備 **HTTPS** 環境或 `localhost` 開啟 `index.html`。
2. 在主面板點選您想玩的應用。
3. 點選網頁上的「連接控制器」，在彈出視窗選擇您的 micro:bit。

## 💻 Micro:bit 參考腳本 (MakeCode)

這適用於賽車遊戲，能精確偵測左右與前後傾斜。
```javascript
// 傾斜角度發送 (Pitch/Roll)
bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Yes)
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)
})

bluetooth.startUartService()

basic.forever(function () {
    let p = input.rotation(Rotation.Pitch)
    let r = input.rotation(Rotation.Roll)
    let payload = "P:" + p + ", R:" + r + "\n"
    bluetooth.uartWriteString(payload)
    basic.pause(50)
})
```

## 📝 疑難排解
- **無法連線**：請確認藍牙設定如圖所示。
- **Android/Windows 問題**：若在電腦上搜尋不到，請嘗試在 Windows 設定中「移除」舊有的 micro:bit 配對紀錄，然後重新由網頁發起請求。
