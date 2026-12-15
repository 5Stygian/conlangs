import convertPhraseToIPA from "./scripts/ipaConversionHelper";

export type ConlangName = "CL1";

export const conlangNames: Record<string, ConlangName> = {
  cl1: "CL1"
}

/** clst stands for `Conlang Symbol Table` in case you forget */
export const clst = {
  CL1: {
    getIPAOf: (phrase: string): string => convertPhraseToIPA("CL1", phrase),
    getIPAWordPairOf: (phrase: string): [string, string] => [convertPhraseToIPA("CL1", phrase), phrase],
    mapping: {
      alphabet: {
        ipa:          ["/ɒ/", "/b/", "/p/", "/k/", "/d/", "/t/", "/ɛ/", "/m/", "/n/", "/u/", "/ɸ/", "/β/", "/s/", "/z/", "/ɕ/", "/ʑ/", "/ʨ/", "/ʥ/", "/i/", "/ɹ/", "/r/", "/j/", "/l̪/", "/w/"],
        romanization: ["a"  , "b"  , "p" ,  "k"  , "d"  , "t"  , "e"  , "m"  , "n"  , "u"  , "f"  , "v"  , "s"  , "z"  , "sh" , "zj" , "ch"  , "dj"  , "i"  , "r"  , "rr" , "y"  , "l"  , "w"  ]  // TODO
      },
      consonants: {
        ipa:          ["/m/", "/n/", "/p/", "/b/", "/t/", "/d/", "/k/", "/ʨ/", "/ʥ/", "/ɸ/", "/β/", "/s/", "/z/", "/ɕ/", "/ʑ/", "/w/", "/ɹ/", "/j/", "/l̪/", "/r/"],
        romanization: ["m"  , "n"  , "p"  , "b"  , "t"  , "d"  , "k"  , "ch"  , "dj"  , "f"  , "v"  , "s"  , "z"  , "sh ", "zj ", "w  ", "r"  , "y"  , "l  ", "rr" ]
      },
      vowels: {
        ipa:          ["/i/", "/u/", "/ɛ/", "/ɒ/"],
        romanization: ["i"  , "u"  , "e"  , "o"  ]
      }
    }
  }
}

export function zipArray(arr1: Array<any>, arr2: Array<any>): Array<any> {
  let out: Array<any> = [];

  for (let i: number = 0; i < (arr1.length >= arr2.length ? arr1.length : arr2.length); i++) {
    if (arr1[i]) out.push(arr1[i]);
    if (arr2[i]) out.push(arr2[i]);
  }

  return out;
}
