/** True only the first time this token should play. A blocked token is still consumed. */
export function claimGreeting(played: { current: number }, token: number, allow: boolean): boolean {
  if (token === 0 || played.current === token) return false;
  played.current = token;
  return allow;
}
