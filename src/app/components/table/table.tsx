import { JSX } from "react/jsx-runtime";

export interface TableProps {
  headers: Array<string>;
  content: Array<string>;
  firstColumnHeader?: boolean;
}

export default function Table(props: TableProps) {
  const headers: Array<JSX.Element> = [];
  const content: Record<string, Array<JSX.Element>> = {};

  {
    let idx: number = 0;

    if (props.firstColumnHeader) {
      headers.push(<th key={idx}></th>);
      idx++;
    }

    for (const it of props.headers) {
      headers.push(<th key={idx}>{it}</th>);
      idx++;
    }
  }

  {
    let idx: number = 0;
    let row: number = 0;

    for (const it of props.content) {
      if ((headers.length * props.content.length - idx) % headers.length === 0)
        row++;

      if (content[row] === undefined)
        content[row] = [];

      if (content[row].length === 0 && props.firstColumnHeader) {
        content[row].push(<th key={idx}>{it}</th>);
      } else {
        content[row].push(<td key={idx}>{it}</td>);
      }

      idx++;
    }
  }

  return (
    <table>
      <tbody>
        <tr>
          {
            headers.map((it) => {
              return it;
            })
          }
        </tr>
        {
          ((): Array<JSX.Element> => {
            const state: Array<JSX.Element> = [];
            let idx: number = 0;

            for (const row of Object.values(content)) {
              state.push(
                <tr key={idx}>
                  {
                    row.map((it) => {
                      return it;
                    })
                  }
                </tr>
              );
              idx++;
            }
            
            return state.flat();
          })()
        }
      </tbody>
    </table>
  );
}
