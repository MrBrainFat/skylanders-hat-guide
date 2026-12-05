export function capitalizeLongWords(text: string) {
  return text.replace(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu, (word) => {
    const length = [...word].filter((character) => /[\p{L}\p{N}]/u.test(character)).length;
    return length >= 4 ? word.replace(/^\p{L}/u, (first) => first.toLocaleUpperCase()) : word;
  });
}
