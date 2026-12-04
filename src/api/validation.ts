export function isRecord(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x)
}

export function keepValidData<Type>(
  inputArray: unknown,
  guard: (x: unknown) => x is Type,
  source: string,
): Type[] {
  if (!Array.isArray(inputArray)) {
    throw new Error(`${source} must contain an array`)
  }
  const validItems = inputArray.filter(guard)
  const rejectedCount = inputArray.length - validItems.length
  if (rejectedCount > 0) {
    console.warn(`${source}: removed ${rejectedCount} invalid item(s)`)
  }
  return validItems
}
