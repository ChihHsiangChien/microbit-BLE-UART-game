basic.forever(function () {
    // 讀取三軸數值 (範圍約 -1024 到 1024)
    let x = input.acceleration(Dimension.X)
    let y = input.acceleration(Dimension.Y)
    let z = input.acceleration(Dimension.Z)
    
    // 格式：X,Y,Z 換行。例如： "120,-45,980\n"
    serial.writeString(x + "," + y + "," + z + "\n")
    
    // 控制頻率，每秒 50 次
    basic.pause(20)
})