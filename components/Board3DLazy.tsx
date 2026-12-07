"use client";

import dynamic from "next/dynamic";
import { BoardFallback } from "./BoardFallback";

export const Board3DLazy = dynamic(() => import("./Board3D"), {
  ssr: false,
  loading: () => <BoardFallback />,
});
