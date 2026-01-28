// Board
let board
let boardWidth = 300
let boardHeight = 550
let context
let tilesHorizontal = 10
let tilesVertical = 20
const shapeNames = ["I", "J", "L", "O", "Z", "S", "T"]
let dropCounter = 0
let dropInterval = 1000
let lastTime = 0

// Tiles
let tile = {
    color: "Red",
    width: 25,
    height: 25,
}

let currentPiece = null  // Add this to store the current piece

window.addEventListener('load', function() {
    board = document.getElementById("board")
    board.width = boardWidth
    board.height = boardHeight
    context = board.getContext("2d")

    currentPiece = createShape()  // Create initial piece
    requestAnimationFrame(update)
})

function update(time = 0) {
    const deltaTime = time - lastTime
    lastTime = time
    
    dropCounter += deltaTime
    
    if (dropCounter > dropInterval) {
        currentPiece.y++
        dropCounter = 0
    }
    context.clearRect(0, 0, board.width, board.height)
    drawBoard()
    drawShape()
    requestAnimationFrame(update)
}

document.addEventListener("keydown", (e) => {
    if(e.key == "ArrowUp") {
        console.log("Test")
        currentPiece.shape = rotateMatrix(currentPiece.shape)
    }
    if(e.key == "ArrowRight") {
        currentPiece.x += 1
    }
    if(e.key == "ArrowLeft") {
        currentPiece.x -= 1
    }
})

function drawBoard() {
    for(let j = 0; j < tilesVertical; j++) {
        for (let i = 0; i < tilesHorizontal; i++) {
            context.strokeStyle = tile.color
            context.strokeRect((i * tile.width) + tile.width, (j * tile.height) + tile.height, tile.width, tile.height)
        }
    }
}

const shapes = {
    I: {
        shapes:
            [
                [
                [0, 0, 0, 0],
                [1, 1, 1, 1],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
                ],

                [
                [0, 0, 1, 0],
                [0, 0, 1, 0],
                [0, 0, 1, 0],
                [0, 0, 1, 0]
                ],

                [
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [1, 1, 1, 1],
                [0, 0, 0, 0]
                ],

                [
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0]
                ],

            ],

        color: "cyan"
    },

    J: {
        shapes: 
            [
                [
                [0, 0, 1, 0],
                [1, 1, 1, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
                ],
                
                [
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 0],
                ],

                [
                [0, 0, 0, 0],
                [1, 1, 1, 0],
                [1, 0, 0, 0],
                [0, 0, 0, 0]
                ],

                [
                [1, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 0, 0]
                ]
            ],

        color: "blue"
    },

    L: {
        shapes:
            [
                [
                [1, 0, 0, 0],
                [1, 1, 1, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
                ],
                [
                [0, 1, 1, 0],
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 0, 0]
                ],
                [
                [1, 1, 1, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
                ],
                [
                [0, 1, 0, 0],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
                [0, 0, 0, 0]
                ]
            ],
        color: "orange"
    },

    O: {
        shapes: 
            [
                [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
                ],
                [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
                ],
                [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
                ],
                [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0]
                ],
            ],

        color: "yellow"
    },

    Z: {
        shape: 
        [
            [
            [1, 1, 0, 0],
            [0, 1, 1, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
            ],

            [
            [0, 1, 0, 0],
            [1, 1, 0, 0],
            [1, 0, 0, 0],
            [0, 0, 0, 0]
            ],

            [
            [1, 1, 0, 0],
            [0, 1, 1, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
            ],

            [
            [0, 1, 0, 0],
            [1, 1, 0, 0],
            [1, 0, 0, 0],
            [0, 0, 0, 0]
            ]
            ]
            


        ],

        color: "red"
    },

    S: {
        shape: [
            [0, 0, 1, 1],
            [0, 1, 1, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        color: "green"
    },

    T: {
        shape: [
            [0, 1, 0, 0],
            [1, 1, 1, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        color: "purple"
    }
}

function createShape() {
    let randShape = Math.floor(Math.random() * shapeNames.length)
    let shapeName = shapeNames[randShape]

    return {
        name: shapeName,
        shape: shapes[shapeName].shape,
        x: 4,
        y: 1,
        color: shapes[shapeName].color
    }
}

function drawShape() {
    if (!currentPiece) return  // Safety check
    
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (currentPiece.shape[j][i] == 1) {
                context.fillStyle = currentPiece.color  // Use the piece's color
                context.fillRect(
                    (i + currentPiece.x) * tile.width + tile.width, 
                    (j + currentPiece.y) * tile.height + tile.height, 
                    tile.width, 
                    tile.height
                )
            }
        }
    }
}

function rotateMatrix(matrix) {
    const N = matrix.length
    return matrix[0].map((_, i) => 
        matrix.map(row => row[i]).reverse()
    )
}