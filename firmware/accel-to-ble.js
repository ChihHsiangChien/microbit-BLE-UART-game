// 1. 藍牙連線事件處理
bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Yes) // 連線後顯示勾勾
})

bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)  // 斷線後顯示叉叉
})

// 2. 啟動程序
// 獲取名字並快速顯示前兩個字，避免長字串導致藍牙堆疊初始化失敗
let myName = control.deviceName()
basic.showString(myName.substr(0, 2))

// 重要：優先啟動 UART 服務
bluetooth.startUartService()

// 3. 數據傳送迴圈
basic.forever(function () {
    let x = input.acceleration(Dimension.X)
    let y = input.acceleration(Dimension.Y)
    let z = input.acceleration(Dimension.Z)

    // 格式化為：X,Y,Z 並加上換行符號 \n (對網頁工具很重要)
    let payload = "" + x + "," + y + "," + z + "\n"

    // 發送數據
    bluetooth.uartWriteString(payload)

    // 頻率控制：100ms (10Hz) 是一個平衡點
    basic.pause(100)
})