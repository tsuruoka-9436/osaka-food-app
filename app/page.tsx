"use client"; // useStateを使うので必要

import { useState } from "react";
import DishCard from "./DishCard";

export default function Home() {
  const [filter, setFilter] = useState("all");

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
  const filteredDishes = dishes.filter((dish) => {
    if (filter === "spicy") {
      return dish.isSpicy === true;
    } else if (filter === "notSpicy") {
      return dish.isSpicy === false;
    } else {
      return true; // "all"のときは、絞り込まず全部残す
    }
  });
  return (
    <div style={{ padding: "40px" }}>
      <button style={{ padding: "40px" }} onClick={(e) => setFilter("all")}>
        すべて
      </button>
      <button style={{ padding: "40px" }} onClick={(e) => setFilter("spicy")}>
        辛い
      </button>
      <button
        style={{ padding: "40px" }}
        onClick={(e) => setFilter("notSpicy")}
      >
        辛くない
      </button>

      <h1>大阪の食べ歩きガイド</h1>
      { filteredDishes.map((dish, i) => (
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
