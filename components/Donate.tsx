"use client";
import { useEffect, useState } from "react";
import Form from "./Form";

type Pick = { id: number; title: string; amount: number };

export default function Donate({ gifts = [] }: { gifts?: Pick[] }) {
  const [amount, setAmount] = useState(""), [gift, setGift] = useState("");
  useEffect(() => {
    const g = gifts.find((x) => String(x.id) === new URLSearchParams(location.search).get("gift"));
    if (g) { setAmount(String(g.amount)); setGift(g.title); }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const options = gifts.length ? gifts.map((g) => ({ key: `g${g.id}`, value: String(g.amount), name: g.title })) : ["2000", "5000", "10000", "25000", "50000"].map((a) => ({ key: a, value: a, name: "" }));
  return (<div className="box">
    <p className="kicker">{gifts.length ? "Choose a gift or type any amount" : "Suggested amounts"}</p>
    <div className="amounts">{options.map((o) => <button key={o.key} type="button" className={amount === o.value && gift === o.name ? "on" : ""} onClick={() => { setAmount(o.value); setGift(o.name); }}>{o.name && `${o.name} · `}₦{Number(o.value).toLocaleString("en-NG")}</button>)}</div>
    <Form key={amount + gift} id="donate" preset={{ amount, gift, frequency: "One time" }} />
  </div>);
}
