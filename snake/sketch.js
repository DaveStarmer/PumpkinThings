function setup() {
    createCanvas(600, 600);
}

function draw() {
    background(0, 128, 128);
    let foodSize = 10
    // square(10, 20, foodSize)
    foood(10, 20)
    // square(10, 67, foodSize)
    foood(10, 67)
    // square(67, 67, foodSize)
    foood(67, 67)
    // square(20, 10, foodSize)
    foood(20, 10)
    text("snake player,lv", 10, 500)
}
function foood(xPos, yPos) {
    let foodsize = 10
    square(xPos, yPos, foodsize)

}