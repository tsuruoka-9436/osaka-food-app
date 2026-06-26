"use client"; // useStateを使うので必要

import { useState } from "react";
import DishCard from "./DishCard";

export default function Home() {
  const [dishes, setDishes] = useState([
    { name: "たこ焼き", price: "¥500〜800", isSpicy: false, priceNumber: 650 },
    {
      name: "お好み焼き",
      price: "¥800〜1,500",
      isSpicy: false,
      priceNumber: 1000,
    },
    { name: "串カツ", price: "¥100〜300/本", isSpicy: true, priceNumber: 200 },
  ]);

  return (
    <div style={{ padding: "40px" }}>
      <h1>大阪の食べ歩きガイド</h1>
      {dishes.map((dish, i) => (
        <DishCard
          key={i}
          name={dish.name}
          price={dish.price}
          isSpicy={dish.isSpicy}
          priceNumber={dish.priceNumber}
        />
      ))}
      <button
        onClick={() => {
          const sorted = [...dishes].sort(
            (a, b) => a.priceNumber - b.priceNumber,
          );
          setDishes(sorted);
        }}
      >
        安い順に並べる
      </button>
    </div>
  );
}
