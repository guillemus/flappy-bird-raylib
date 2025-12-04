import { rl, RAYWHITE, DARKGRAY, RED } from './raylib'

export function mainLoop() {
    rl.BeginDrawing()
    rl.ClearBackground(RAYWHITE)
    rl.DrawText(Buffer.from('Helllo\0'), 250, 280, 30, DARKGRAY)
    rl.DrawCircle(400, 200, 50, RED)
    rl.EndDrawing()
}
