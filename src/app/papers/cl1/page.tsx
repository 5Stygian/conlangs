import Content from "@/app/components/content/content";
import Table from "@/app/components/table/table";

export default function Page() {
  return (
    <Content>
      <Table 
        firstColumnIsHeader={true}
        title={{
          level: 1,
          title: "Consonants"
        }}
        headers={[                       "Bilabial", "Labial", "Alveolar", "Palatal", "Velar"]}
        content={["Nasal"              , "m"       , ""      , "n"       , ""       , "",
                  "Plosive"            , "p\tb"    , ""      , "t\td"    , ""       , "k",
                  "Affricate"          , ""        , ""      , ""        , "ʨ\tʥ"   , "",
                  "Fricative"          , "ɸ\tβ"    , ""      , "s\tz"    , "ɕ\tʑ"   , "",
                  "Approximant"        , ""        , "w"     , "ɹ"       , "j"      , "",
                  "Lateral Approximant", ""        , ""      , "l̪"       , ""       , "",
                  "Trill"              , ""        , ""      , "r"       , ""       , "",
        ]}
      />
      <Table
        title={{
          level: 2,
          title: "Romanizations"
        }}
        headers={["IPA", "Romanization"]}
        content={["/m/", "m",
                  "/n/", "n",
                  "/p/", "p",
                  "/b/", "b",
                  "/t/", "t",
                  "/d/", "d",
                  "/k/", "k",
                  "/ʨ/", "ch",
                  "/ʥ/", "dj",
                  "/ɸ/", "f",
                  "/β/", "v",
                  "/s/", "s",
                  "/z/", "z",
                  "/ɕ/", "sh",
                  "/ʑ/", "zj",
                  "/w/", "w",
                  "/ɹ/", "r",
                  "/j/", "y",
                  "/l̪/", "l",
                  "/r/", "rr"
        ]}
      />
      <Table
        firstColumnIsHeader={true}
        title={{
          level: 1,
          title: "Vowels"
        }}
        headers={[            "Front", "Back"]}
        content={["Close"   , "i"    , "u",
                  "Open-Mid", "ɛ"    , "",
                  "Open"    , ""     , "ɒ"

        ]}
      />
      <Table
        title={{
          level: 2,
          title: "Romanizations"
        }}
        headers={["IPA", "Romanization"]}
        content={["/i/", "i",
                  "/u/", "u",
                  "/ɛ/", "e",
                  "/ɒ/", "o"
        ]}
      />
    </Content>
  );
}
