import * as rl from './raylib'

const screenWidth = 800
const screenHeight = 600

// Bird
let birdY = screenHeight / 2
let birdVelocity = 0
const birdX = 100
const birdRadius = 20
const gravity = 800
const jumpForce = -350

// Pipes
const pipeWidth = 60
const pipeGap = 180
const pipeSpeed = 200
let pipes: { x: number; gapY: number }[] = []
let pipeTimer = 0
const pipeInterval = 1.8

// Game state
let score = 0
let gameOver = false

function spawnPipe() {
    const gapY = 100 + Math.random() * (screenHeight - 200 - pipeGap)
    pipes.push({ x: screenWidth, gapY })
}

function reset() {
    birdY = screenHeight / 2
    birdVelocity = 0
    pipes = []
    pipeTimer = 0
    score = 0
    gameOver = false
}

rl.InitWindow(rl.sym, screenWidth, screenHeight, 'Flappy Bird')
rl.SetTargetFPS(rl.sym, 60)

while (!rl.WindowShouldClose(rl.sym)) {
    const dt = rl.GetFrameTime(rl.sym)

    // Input
    if (rl.IsKeyPressed(rl.sym, rl.KEY_SPACE) || rl.IsMouseButtonPressed(rl.sym, rl.MOUSE_LEFT)) {
        if (gameOver) {
            reset()
        } else {
            birdVelocity = jumpForce
        }
    }

    if (!gameOver) {
        // Bird physics
        birdVelocity += gravity * dt
        birdY += birdVelocity * dt

        // Spawn pipes
        pipeTimer += dt
        if (pipeTimer >= pipeInterval) {
            spawnPipe()
            pipeTimer = 0
        }

        // Update pipes
        for (const pipe of pipes) {
            pipe.x -= pipeSpeed * dt
        }

        // Remove off-screen pipes and score
        const firstPipe = pipes[0]
        if (firstPipe && firstPipe.x + pipeWidth < 0) {
            pipes.shift()
            score++
        }

        // Collision detection
        // Floor/ceiling
        if (birdY - birdRadius < 0 || birdY + birdRadius > screenHeight) {
            gameOver = true
        }

        // Pipes
        for (const pipe of pipes) {
            const inPipeX = birdX + birdRadius > pipe.x && birdX - birdRadius < pipe.x + pipeWidth
            if (inPipeX) {
                const inGap =
                    birdY - birdRadius > pipe.gapY && birdY + birdRadius < pipe.gapY + pipeGap
                if (!inGap) {
                    gameOver = true
                }
            }
        }
    }

    // Draw
    rl.BeginDrawing(rl.sym)
    rl.ClearBackground(rl.sym, rl.color(135, 206, 235)) // sky blue

    const mem = process.memoryUsage()
    rl.DrawText(rl.sym, `Heap: ${Math.round(mem.heapUsed / 1024)}KB`, 10, 70, 20, rl.DARKGRAY)
    rl.DrawText(rl.sym, `RSS: ${Math.round(mem.rss / 1024 / 1024)}MB`, 10, 95, 20, rl.DARKGRAY)

    // Pipes
    for (const pipe of pipes) {
        // Top pipe
        rl.DrawRectangle(rl.sym, Math.floor(pipe.x), 0, pipeWidth, Math.floor(pipe.gapY), rl.GREEN)
        // Bottom pipe
        const bottomY = pipe.gapY + pipeGap
        rl.DrawRectangle(
            rl.sym,
            Math.floor(pipe.x),
            Math.floor(bottomY),
            pipeWidth,
            screenHeight - Math.floor(bottomY),
            rl.GREEN
        )
    }

    // Bird
    rl.DrawCircle(rl.sym, birdX, Math.floor(birdY), birdRadius, rl.color(255, 200, 0))

    // Score & FPS
    rl.DrawText(rl.sym, `Score: ${score}`, 10, 10, 30, rl.BLACK)
    rl.DrawText(rl.sym, `FPS: ${rl.GetFPS(rl.sym)}`, 10, 45, 20, rl.DARKGRAY)

    if (gameOver) {
        rl.DrawText(rl.sym, 'GAME OVER', 280, 250, 50, rl.RED)
        rl.DrawText(rl.sym, 'Press SPACE to restart', 240, 320, 25, rl.DARKGRAY)
    }

    rl.EndDrawing(rl.sym)
}

rl.CloseWindow(rl.sym)
