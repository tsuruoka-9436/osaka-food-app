"use client";

import { useState } from "react";

type DishCardProps = {
  name: string;
  price: string;
  isSpicy: boolean;
  priceNumber: number;
};
export default function DishCard({
  name,
  price,
  isSpicy,
  priceNumber,
}: DishCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [good, setGood] = useState(false);
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "16px",
        marginBottom: "8px",
        cursor: "pointer",
        backgroundColor: isSpicy ? "#fdf3ec" : "#fff",
      }}
      onClick={() => setIsOpen(!isOpen)}
    >
      
      <div style={{ fontSize: "20px", fontWeight: "bold" }}>{name}</div>

      {isSpicy && (
        <div style={{ fontSize: "20px", fontWeight: "bold" }}>🌶️辛い</div>
      )}

      <div style={{ color: "#D85A30" }}>{price}</div>
      {isOpen && (
        <div style={{ marginTop: "10px", fontSize: "14px", color: "#666" }}>
          ここに{name}の詳細説明が入ります。クリックでまた閉じます。
        </div>
      )}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setGood(!good);
        }}
      >
        {good ? "💖" : "❤️"}
      </button>

      <div style={{ fontSize: "20px", fontWeight: "bold" }}>
        税込み目安：¥ {TaxIncluded(priceNumber)}
      </div>
    </div>
  );
}
function TaxIncluded(priceNumber: number) {
  return priceNumber * 1.1;
}
