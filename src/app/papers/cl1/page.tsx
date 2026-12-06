import Content from "@/app/components/content/content";
import Table from "@/app/components/table/table";

export default function Page() {
  return (
    <Content>
      <h1>Consonants</h1>
      <Table 
        firstColumnIsHeader={true}
        headers={[                       "Bilabial", "Labial", "Alveolar", "Palatal", "Velar"]}
        content={["Nasal"              , "m"       , ""      , "n"       , ""       , "",
                  "Plosive"            , "p   b"   , ""      , "t   d"   , ""       , "k",
                  "Affricate"          , ""        , ""      , ""        , "ʨ   ʥ"  , "",
                  "Fricative"          , "ɸ   β"   , ""      , "s   z"   , "ɕ   ʑ"  , "",
                  "Approximant"        , ""        , "w"     , "ɹ"       , "j"      , "",
                  "Lateral Approximant", ""        , ""      , "l̪"       , ""       , "",
                  "Trill"              , ""        , ""      , "r"       , ""       , "",
        ]}
      />
      <h2>Romanizations</h2>
      <Table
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
    </Content>
  );
}
