export function randomInt(max) {
  return Math.floor(Math.random() * max);
}

export function pickN(list, n) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, n);
}

export function pickOne(list) {
  return list[randomInt(list.length)];
}
