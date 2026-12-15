import { ConlangName, conlangSymbolTable } from "../globals";

export default function convertPhraseToIPA(clName: ConlangName, phrase: string): string {
  let inter: string = "";
  let out: string = "[";

  for (let i: number = 0; i < phrase.length; i++) {
    let str: string = phrase[i];

    switch (str) {
      case "s":
        str += phrase[i+1] === "h" ? "h" : "";
        break;
      case "d": case "z":
        str += phrase[i+1] === "j" ? "j" : "";
        break;
      default:
        break;
    }

    // w readability??
    const ipa: string | undefined = conlangSymbolTable[clName].mapping.alphabet.ipa[conlangSymbolTable[clName].mapping.alphabet.romanization.indexOf(str)];

    inter += str === " " ?
      " " :
      ipa ?
        ipa :
        ""  ;
  }

  inter += "]";
  inter.split("/").map((it) => out += it)

  console.log(out);
  return out;
}
