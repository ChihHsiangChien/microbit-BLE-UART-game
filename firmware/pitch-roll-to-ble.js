// 1. 藍牙連線事件處理
bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Yes)
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)
})

// 2. 啟動程序
bluetooth.startUartService()
// Serial 預設就是開啟的，通常不需要額外啟動

// 3. 數據傳送迴圈
basic.forever(function () {
    let p = input.rotation(Rotation.Pitch)
    let r = input.rotation(Rotation.Roll)

    // 格式化字串
    let payload = "P:" + p + ", R:" + r + "\n"

    // 同時發送到藍牙與 USB Serial
    bluetooth.uartWriteString(payload)
    serial.writeString(payload)

    basic.pause(50) // 提升到 20Hz (50ms) 讓遊戲反應更靈敏
})