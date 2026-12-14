import { ConlangName } from "../globals";

export function convertToIPA(clName: ConlangName, phrase: string): string {
  let out: string = "";

  switch (clName) {
    case "CL-1":
      out = "TODO";
      break;
  }

  return out;
}
