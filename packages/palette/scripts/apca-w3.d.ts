declare module 'apca-w3' {
  /** Signed Lc; negative means light text on a dark background. */
  export function calcAPCA(text: string, background: string): number
}
