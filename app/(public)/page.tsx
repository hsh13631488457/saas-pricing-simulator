import type { Metadata } from "next";
import Simulator from "./simulator";

export const metadata: Metadata = { alternates: { canonical: "/" } };
export default function Page() { return <Simulator />; }
