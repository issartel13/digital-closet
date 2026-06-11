"use client";

import { useState } from "react";

export default function Home() {

  const [selectedCategory, setSelectedCategory] = useState("Tops");

  const [outfitItems, setOutfitItems] = useState<any[]>([]);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);

  const clothes = {
    Tops: [
      {
        name: "Top blanco H&M largo",
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
      },

      {
        name: "Top negro Zara",
        image:
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c",
      },
    ],

    Jeans: [
      {
        name: "Jeans wide leg azul",
        image:
          "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
      },
    ],

    Polerones: [
      {
        name: "Polerón gris Nike",
        image:
          "https://images.unsplash.com/photo-1503341504253-dff4815485f1",
      },
    ],

    Chaquetas: [
      {
        name: "Chaqueta cuero negra",
        image:
          "https://images.unsplash.com/photo-1523398002811-999ca8dec234",
      },
    ],

    Zapatos: [
      {
        name: "Jordan blancas",
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      },
    ],
  };

  const addToOutfit = (item: any) => {

    const alreadyExists = outfitItems.find(
      (outfitItem) => outfitItem.name === item.name
    );

    if (alreadyExists) {

      setOutfitItems(
        outfitItems.filter(
          (outfitItem) => outfitItem.name !== item.name
        )
      );

    } else {

      setOutfitItems([
        ...outfitItems,
        {
          ...item,
          x: 50,
          y: 50,
        },
      ]);

    }
  };

  return (
    <main className="h-screen bg-zinc-100 flex">

      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-zinc-200 p-6 flex flex-col overflow-y-auto">

        <h1 className="text-2xl font-bold mb-8">
          Digital Closet
        </h1>

        <div className="space-y-3">

          {Object.keys(clothes).map((category) => (

            <div key={category}>

              <button
                onClick={() => setSelectedCategory(category)}
                className={`w-full text-left p-3 rounded-xl transition ${selectedCategory === category
                  ? "bg-black text-white"
                  : "hover:bg-zinc-100"
                  }`}
              >
                {category}
              </button>

              {selectedCategory === category && (

                <div className="ml-4 mt-2 space-y-2">

                  {clothes[category as keyof typeof clothes].map(
                    (item, index) => (

                      <div
                        key={index}
                        onClick={() => addToOutfit(item)}
                        className="text-sm text-zinc-600 hover:text-black cursor-pointer"
                      >
                        • {item.name}
                      </div>

                    )
                  )}

                </div>

              )}

            </div>

          ))}

        </div>

        <button className="mt-auto bg-black text-white rounded-xl py-3 hover:opacity-90">
          + Agregar prenda
        </button>

      </aside>

      {/* Outfit Board */}
      <section className="flex-1 p-8">

        <div
          className="w-full h-full bg-white rounded-3xl border-2 border-dashed border-zinc-300 relative overflow-hidden"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {

            if (draggingIndex === null) return;

            const rect = e.currentTarget.getBoundingClientRect();

            const newX = e.clientX - rect.left - 100;
            const newY = e.clientY - rect.top - 120;

            const updatedItems = [...outfitItems];

            updatedItems[draggingIndex].x = newX;
            updatedItems[draggingIndex].y = newY;

            setOutfitItems(updatedItems);
          }}
        >

          <>
            {outfitItems.map((item, index) => (

              <div
                key={index}
                draggable
                onDragStart={() => setDraggingIndex(index)}
                onDragEnd={() => setDraggingIndex(null)}
                className="w-48 bg-zinc-50 rounded-2xl p-3 cursor-move absolute"
                style={{
                  left: item.x,
                  top: item.y,
                }}
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-56 object-cover rounded-xl"
                />

                <p className="mt-3 text-sm font-medium">
                  {item.name}
                </p>

              </div>

            ))}
          </>

          {outfitItems.length === 0 && (

            <div className="absolute top-6 left-6 text-zinc-400">
              Aquí aparecerán las prendas de tu outfit 👀
            </div>

          )}

        </div>

      </section>

    </main>
  );
}