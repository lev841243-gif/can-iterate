export default function canIterate(value) {
  // У строк метод доступен через прототип, а у null и undefined его нет.
  return typeof value?.[Symbol.iterator] === 'function';
}
