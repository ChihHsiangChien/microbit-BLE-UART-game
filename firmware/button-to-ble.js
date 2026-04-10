input.onButtonPressed(Button.A, function () {
    // 先傳送資料（瞬間），再顯示燈號
    serial.writeString("1\n")
    // 改用 showIcon 或直接點亮一個點，不要捲動數字
    led.plot(0, 0) 
    basic.pause(100)
    led.unplot(0, 0)
})

input.onButtonPressed(Button.B, function () {
    serial.writeString("2\n")
    led.plot(4, 4)
    basic.pause(100)
    led.unplot(4, 4)
})