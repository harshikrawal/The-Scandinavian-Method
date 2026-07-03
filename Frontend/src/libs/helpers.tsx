export function getAgeOptions(from: number, to: number) {
  let ageArr = []

  for (let i = from; i <= to; i++) {
    ageArr.push({
      title: i.toString(),
      value: i
    })
  }

  return ageArr
}

export function getHeightOptions() {
  let heightArr = []

  for (let f = 4; f <= 7; f++) {
    for (let i = 0; i <= 12; i++) {
      heightArr.push({
        title: f.toString() + "." + i.toString() + " ft",
        value: f.toString + "." + i.toString()
      })
    }
  }

  return heightArr
}

export default function mergeConditionalClasses(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
} // this function will join all classes and return string of classes
