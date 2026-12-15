import { ConlangName, clst } from "../globals";

export default function convertPhraseToIPA(clName: ConlangName, phrase: string): string {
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
    const ipa: string | undefined = clst[clName].mapping.alphabet.ipa[clst[clName].mapping.alphabet.romanization.indexOf(str)].replace(/\//g, "");

    out += ipa ?
      ipa :
      str === " " ?
        " " :
        "";
  }

  out += "]";

  console.log(out);
  return out;
}
