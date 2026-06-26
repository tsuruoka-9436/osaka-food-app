import DishCard from "./DishCard";

const dishes = [
  { name: "たこ焼き", price: "¥500〜800", isSpicy: false, priceNumber: 650 }, // name → names に変えた
  {
    name: "お好み焼き",
    price: "¥800〜1,500",
    isSpicy: false,
    priceNumber: 1000,
  },
  { name: "串カツ", price: "¥100〜300/本", isSpicy: true, priceNumber: 200 },
];

export default function Home() {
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
    </div>
  );
}
