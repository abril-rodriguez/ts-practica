const colors: Array<string> = [
  'black',
  'brown',
  'red',
  'orange',
  'yellow',
  'green',
  'blue',
  'violet',
  'grey',
  'white',
]

export function decodedValue(input: Array<string>): number {
  return Number(
    String(colors.indexOf(input[0])) + String(colors.indexOf(input[1])),
  )
}
