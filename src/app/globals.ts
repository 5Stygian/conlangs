export type ConlangName = "CL1";

export const conlangNames: Record<string, ConlangName> = {
  cl1: "CL1"
}

export const conlangSymbolTable: Record<ConlangName, Record<string, string>> {
  CL1: {
    mapping: {
      alphabet: {
        ipa:          [], // TODO
        romanization: []  // TODO
      },
      consonants: {
        ipa:          ["/m/", "/n/", "/p/", "/b/", "/t/", "/d/", "/k/", "/ʨ/", "/ʥ/", "/ɸ/", "/β/", "/s/", "/z/", "/ɕ/", "/ʑ/", "/w/", "/ɹ/", "/j/", "/l̪/", "/r/"],
        romanization: ["m"  , "n"  , "p"  , "b"  , "t"  , "d"  , "k"  , "ch" , "dj" , "f"  , "v"  , "s"  , "z"  , "sh ", "zj ", "w  ", "r"  , "j  ", "l  ", "rr" ]
      },
      vowels: {
        ipa:          ["/i/", "/u/", "/ɛ/", "/ɒ/"],
        romanization: ["i"  , "u"  , "e"  , "o"  ]
      }
    }
  }
}
