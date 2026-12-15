import Segment from "@/app/components/dux/segment";
import Table from "@/app/components/dux/table";
import { clst, zipArray } from "@/app/globals";

export default function Page() {
  return (
    <>
      <Segment
        title="Sounds"
      >
        <Table 
          firstColumnIsHeader={true}
          title={{
            level: 1,
            title: "Consonants"
          }}
          headers={[                       "Bilabial", "Labial", "Alveolar", "Palatal", "Velar"]}
          content={["Nasal"              , "m"       , ""      , "n"       , ""       , "",
                    "Plosive"            , "p\tb"    , ""      , "t\td"    , ""       , "k",
                    "Affricate"          , ""        , ""      , ""        , "ʨ\tʥ" , "",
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
          content={
            zipArray(
              clst.CL1.mapping.consonants.ipa, 
              clst.CL1.mapping.consonants.romanization
            )
          }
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
          content={
            zipArray(
              clst.CL1.mapping.vowels.ipa, 
              clst.CL1.mapping.vowels.romanization
            )
          }
        />
      </Segment>
      <Segment title="Pronouns">
        <Table
          firstColumnIsHeader={true}
          title={{
            level: 1,
            title: "Personal Pronouns"
          }}
          headers={[                 "IPA", "Romanization"]}
          content={["First Person" , clst.CL1.getIPAWordPairOf("ro"),
                    "Second Person", clst.CL1.getIPAWordPairOf(""),
                    "Third Person" , clst.CL1.getIPAWordPairOf("")
          ]}
        />
      </Segment>
    </>
  );
}
