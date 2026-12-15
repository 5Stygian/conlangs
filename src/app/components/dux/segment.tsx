"use client";

import { JSX, Suspense, useEffect, useState } from "react";
import DuxHeader from "./header";
import SuspenseFallback from "../misc/suspenseFallback";

export interface SegmentProps {
  title?: string;
  children?: React.ReactNode;
}

export default function Segment(props: SegmentProps) {
  const [isCollapsed, setCollapsed] = useState<boolean>(false);
  const [id, setId] = useState<string>("");

  const displayTitle: JSX.Element = props.title ?
    <h1 className="dux-title duxsegment-title">{props.title}</h1> :
    <></>;

  useEffect((): void => setId(`duxsegment-${crypto.randomUUID()}`), []);

  return (
    <Suspense fallback={<SuspenseFallback />}>
      <section className="duxsegment">
        <DuxHeader
          title={displayTitle}
          isCollapsed={isCollapsed}
          setCollapsed={setCollapsed}
          eid={id}
        />
        <div id={id} className="duxsegment-body">
          {props.children}
        </div>
      </section>
    </Suspense>
  );
}
