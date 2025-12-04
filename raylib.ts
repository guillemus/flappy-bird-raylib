import { dlopen, FFIType } from 'bun:ffi'

const LIB_PATH = '/opt/homebrew/lib/libraylib.dylib'

// ============================================
// Color helpers
// ============================================

export function color(r: number, g: number, b: number, a: number = 255): number {
    return (r | (g << 8) | (b << 16) | (a << 24)) >>> 0
}

export const RAYWHITE = color(245, 245, 245, 255)
export const WHITE = color(255, 255, 255, 255)
export const BLACK = color(0, 0, 0, 255)
export const RED = color(230, 41, 55, 255)
export const GREEN = color(0, 228, 48, 255)
export const BLUE = color(0, 121, 241, 255)
export const DARKGRAY = color(80, 80, 80, 255)
export const LIGHTGRAY = color(200, 200, 200, 255)

// ============================================
// Constants
// ============================================

export const KEY_Q = 81
export const KEY_W = 87
export const KEY_A = 65
export const KEY_S = 83
export const KEY_D = 68
export const KEY_SPACE = 32
export const KEY_ESCAPE = 256
export const KEY_LEFT_CONTROL = 341
export const KEY_LEFT_SUPER = 343

export const MOUSE_LEFT = 0
export const MOUSE_RIGHT = 1

export const FLAG_WINDOW_UNFOCUSED = 0x00000800

// ============================================
// FFI Bindings
// ============================================

// Window
export function InitWindow(s: typeof sym, width: number, height: number, title: string) {
    s.InitWindow(width, height, Buffer.from(title + '\0'))
}
InitWindow.ffi = {
    args: [FFIType.i32, FFIType.i32, FFIType.cstring],
    returns: FFIType.void,
} as const

export function SetConfigFlags(s: typeof sym, flags: number) {
    s.SetConfigFlags(flags)
}
SetConfigFlags.ffi = { args: [FFIType.u32], returns: FFIType.void } as const

export function CloseWindow(s: typeof sym) {
    s.CloseWindow()
}
CloseWindow.ffi = { args: [], returns: FFIType.void } as const

export function WindowShouldClose(s: typeof sym): boolean {
    return s.WindowShouldClose()
}
WindowShouldClose.ffi = { args: [], returns: FFIType.bool } as const

// Drawing
export function BeginDrawing(s: typeof sym) {
    s.BeginDrawing()
}
BeginDrawing.ffi = { args: [], returns: FFIType.void } as const

export function EndDrawing(s: typeof sym) {
    s.EndDrawing()
}
EndDrawing.ffi = { args: [], returns: FFIType.void } as const

export function ClearBackground(s: typeof sym, c: number) {
    s.ClearBackground(c)
}
ClearBackground.ffi = { args: [FFIType.u32], returns: FFIType.void } as const

export function SetTargetFPS(s: typeof sym, fps: number) {
    s.SetTargetFPS(fps)
}
SetTargetFPS.ffi = { args: [FFIType.i32], returns: FFIType.void } as const

export function DrawText(
    s: typeof sym,
    text: string,
    x: number,
    y: number,
    fontSize: number,
    c: number
) {
    s.DrawText(Buffer.from(text + '\0'), x, y, fontSize, c)
}
DrawText.ffi = {
    args: [FFIType.cstring, FFIType.i32, FFIType.i32, FFIType.i32, FFIType.u32],
    returns: FFIType.void,
} as const

export function DrawCircle(
    s: typeof sym,
    centerX: number,
    centerY: number,
    radius: number,
    c: number
) {
    s.DrawCircle(centerX, centerY, radius, c)
}
DrawCircle.ffi = {
    args: [FFIType.i32, FFIType.i32, FFIType.f32, FFIType.u32],
    returns: FFIType.void,
} as const

export function DrawRectangle(
    s: typeof sym,
    x: number,
    y: number,
    width: number,
    height: number,
    c: number
) {
    s.DrawRectangle(x, y, width, height, c)
}
DrawRectangle.ffi = {
    args: [FFIType.i32, FFIType.i32, FFIType.i32, FFIType.i32, FFIType.u32],
    returns: FFIType.void,
} as const

// Input - Mouse
export function GetMouseX(s: typeof sym): number {
    return s.GetMouseX()
}
GetMouseX.ffi = { args: [], returns: FFIType.i32 } as const

export function GetMouseY(s: typeof sym): number {
    return s.GetMouseY()
}
GetMouseY.ffi = { args: [], returns: FFIType.i32 } as const

export function IsMouseButtonPressed(s: typeof sym, button: number): boolean {
    return s.IsMouseButtonPressed(button)
}
IsMouseButtonPressed.ffi = { args: [FFIType.i32], returns: FFIType.bool } as const

// Input - Keyboard
export function IsKeyPressed(s: typeof sym, key: number): boolean {
    return s.IsKeyPressed(key)
}
IsKeyPressed.ffi = { args: [FFIType.i32], returns: FFIType.bool } as const

export function IsKeyDown(s: typeof sym, key: number): boolean {
    return s.IsKeyDown(key)
}
IsKeyDown.ffi = { args: [FFIType.i32], returns: FFIType.bool } as const

// Timing
export function GetFrameTime(s: typeof sym): number {
    return s.GetFrameTime()
}
GetFrameTime.ffi = { args: [], returns: FFIType.f32 } as const

export function GetFPS(s: typeof sym): number {
    return s.GetFPS()
}
GetFPS.ffi = { args: [], returns: FFIType.i32 } as const

// ============================================
// Load symbols
// ============================================

export const { symbols: sym } = dlopen(LIB_PATH, {
    InitWindow: InitWindow.ffi,
    SetConfigFlags: SetConfigFlags.ffi,
    CloseWindow: CloseWindow.ffi,
    WindowShouldClose: WindowShouldClose.ffi,
    BeginDrawing: BeginDrawing.ffi,
    EndDrawing: EndDrawing.ffi,
    ClearBackground: ClearBackground.ffi,
    SetTargetFPS: SetTargetFPS.ffi,
    DrawText: DrawText.ffi,
    DrawCircle: DrawCircle.ffi,
    DrawRectangle: DrawRectangle.ffi,
    GetMouseX: GetMouseX.ffi,
    GetMouseY: GetMouseY.ffi,
    IsMouseButtonPressed: IsMouseButtonPressed.ffi,
    IsKeyPressed: IsKeyPressed.ffi,
    IsKeyDown: IsKeyDown.ffi,
    GetFrameTime: GetFrameTime.ffi,
    GetFPS: GetFPS.ffi,
})

// Composite helper
export function getMousePosition(s: typeof sym): { x: number; y: number } {
    return { x: GetMouseX(s), y: GetMouseY(s) }
}
