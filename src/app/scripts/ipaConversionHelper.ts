import { ConlangName } from "../globals";

export default function convertToIPA(clName: ConlangName, phrase: string): string {
  let out: string = "[";

  switch (clName) {
    case "CL1":
      for (const it of phrase) {
        // TODO
      }
      
      out += "]";
      break;
  }

  return out;
}
