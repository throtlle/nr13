export { default as valves } from './valves.json'
export function band(target: number, tol: number, u: number, readings: number[]) {
  const deviation = Math.max(...readings.map((x) => Math.abs(x - target)))
  const state =
    deviation + u <= tol + 1e-10
      ? 'Dentro da faixa'
      : deviation - u > tol + 1e-10
        ? 'Fora da faixa'
        : 'Inconclusivo'
  return { deviation, state }
}
