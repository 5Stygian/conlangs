"use client";

import { useEffect, useState } from "react";
import { JSX } from "react/jsx-runtime";
import CollapseButton from "./collapseButton";
import HeaderOfLevel, { HeaderLevel } from "../misc/header";

export interface TableProps {
  headers: Array<string>;
  content: Array<string>;
  firstColumnIsHeader?: boolean;
  title?: {
    level: HeaderLevel,
    title: string
  };
}

export default function Table(props: TableProps) {
  const [isCollapsed, setCollapsed] = useState<boolean>(false);
  const [tid, setTid] = useState<string>("");

  const headers: Array<JSX.Element> = [];
  const content: Record<string, Array<JSX.Element>> = {};
  const displayTitle: JSX.Element = props.title ?
    ((): JSX.Element => {
      return HeaderOfLevel({
        level: props.title.level,
        content: props.title.title,
        properties: {
          className: "duxtable-title"
        }
      });
    })() :
    <></>;

  {
    let idx: number = 0;

    if (props.firstColumnIsHeader) {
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
      if ((headers.length * props.content.length - idx) % headers.length === 0) {
        row++;
        content[row] = [];
      }

      if (content[row].length === 0 && props.firstColumnIsHeader) {
        content[row].push(<th key={idx}>{it}</th>);
      } else {
        content[row].push(<td key={idx}>{it}</td>);
      }

      idx++;
    }
  }

  useEffect((): void => setTid(`duxtable-${crypto.randomUUID()}`), []);

  return (
    <div className="duxtable">
      <div className="duxtable-header">
        {displayTitle}
        <CollapseButton
          isCollapsed={isCollapsed}
          setCollapsed={setCollapsed}
          eid={tid}
        />
      </div>
      <table id={tid}>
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
    </div>
  );
}
