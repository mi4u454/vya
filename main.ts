input.onButtonPressed(Button.A, function () {
    basic.showString("ERES EL/LA MEJOR")
    basic.pause(500)
    basic.showIcon(IconNames.Happy)
})
input.onGesture(Gesture.Shake, function () {
    basic.showString("¿COMO ESTAS?")
})
input.onButtonPressed(Button.B, function () {
    basic.showString("TU VIDA ES BELLA")
    basic.pause(500)
    basic.showIcon(IconNames.Heart)
})
