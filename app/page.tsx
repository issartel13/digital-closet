"use client";

import { useState } from "react";
import { Rnd } from "react-rnd";

import { signInWithRedirect } from "firebase/auth";

import { auth, provider } from "../lib/firebase";

export default function Home() {

  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(null);

  const [outfitItems, setOutfitItems] = useState<any[]>([]);

  const [showModal, setShowModal] = useState(false);

  const [user, setUser] = useState<any>(null);

  const [newClothingName, setNewClothingName] =
    useState("");

  const [newClothingImage, setNewClothingImage] =
    useState("");

  const [newClothingCategory, setNewClothingCategory] =
    useState("Tops");

  const [clothes, setClothes] = useState({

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

    "Poleras Oversize": [
      {
        name: "Polera oversize gris",
        image:
          "https://images.unsplash.com/photo-1523398002811-999ca8dec234",
      },
    ],

    Polerones: [
      {
        name: "Polerón gris Nike",
        image:
          "https://images.unsplash.com/photo-1503341504253-dff4815485f1",
      },
    ],

    Camisas: [
      {
        name: "Camisa blanca formal",
        image:
          "https://images.unsplash.com/photo-1603252109303-2751441dd157",
      },
    ],

    Chaquetas: [
      {
        name: "Chaqueta cuero negra",
        image:
          "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
      },
    ],

    Jeans: [
      {
        name: "Jeans wide leg azul",
        image:
          "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
      },
    ],

    Zapatos: [
      {
        name: "Jordan blancas",
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      },
    ],

  });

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

  const loginWithGoogle = async () => {

    try {

      await signInWithRedirect(
        auth,
        provider
      );

    } catch (error) {

      console.log(error);

    }
  };

  const createClothingItem = () => {

    if (!newClothingName || !newClothingImage) return;

    const updatedClothes = { ...clothes };

    updatedClothes[
      newClothingCategory as keyof typeof clothes
    ].push({
      name: newClothingName,
      image: newClothingImage,
    });

    setClothes(updatedClothes);

    setNewClothingName("");
    setNewClothingImage("");
    setShowModal(false);
  };

  return (
    <main className="h-screen bg-zinc-100 flex">

      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-zinc-200 p-6 flex flex-col overflow-y-auto">

        <div className="mb-8">

          <h1 className="text-2xl font-bold mb-4">
            Digital Closet
          </h1>

          {!user ? (

            <button
              onClick={loginWithGoogle}
              className="w-full bg-black text-white py-3 rounded-xl"
            >
              Iniciar sesión con Google
            </button>

          ) : (

            <div className="text-sm text-zinc-600">
              Sesión iniciada como:
              <br />
              {user.email}
            </div>

          )}

        </div>

        <div className="space-y-3">

          {Object.keys(clothes).map((category) => (

            <div key={category}>

              <button
                onClick={() =>
                  setSelectedCategory(
                    selectedCategory === category
                      ? null
                      : category
                  )
                }
                className={`w-full text-left p-3 rounded-xl transition ${selectedCategory === category
                  ? "bg-black text-white"
                  : "hover:bg-zinc-100"
                  }`}
              >
                {category}
              </button>

              {selectedCategory === category && (

                <div className="ml-4 mt-2 space-y-2">

                  {clothes[
                    category as keyof typeof clothes
                  ].map((item, index) => (

                    <div
                      key={index}
                      onClick={() => addToOutfit(item)}
                      className="text-sm text-zinc-600 hover:text-black cursor-pointer"
                    >
                      • {item.name}
                    </div>

                  ))}

                </div>

              )}

            </div>

          ))}

        </div>

        <button
          onClick={() => setShowModal(true)}
          className="mt-auto bg-black text-white rounded-xl py-3 hover:opacity-90"
        >
          + Agregar prenda
        </button>

      </aside>

      {/* Main Area */}
      <section className="flex-1 p-8 flex flex-col">

        <div className="mb-4 flex justify-end">

          <button
            onClick={() => setOutfitItems([])}
            className="bg-black text-white px-5 py-2 rounded-xl hover:opacity-90 transition"
          >
            Limpiar Outfit
          </button>

        </div>

        {/* Outfit Board */}
        <div
          className="w-full h-full bg-white rounded-3xl border-2 border-dashed border-zinc-300 relative overflow-hidden"
        >

          <>
            {outfitItems.map((item, index) => (

              <Rnd
                key={index}
                default={{
                  x: item.x,
                  y: item.y,
                  width: 190,
                  height: 320,
                }}
                bounds="parent"
                onDragStop={(e, d) => {

                  const updatedItems = [...outfitItems];

                  updatedItems[index].x = d.x;
                  updatedItems[index].y = d.y;

                  setOutfitItems(updatedItems);
                }}
                enableResizing={false}
              >

                <div className="w-full h-full bg-zinc-50 rounded-2xl p-3 cursor-move shadow-sm">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-56 object-cover rounded-xl"
                  />

                  <p className="mt-3 text-sm font-medium">
                    {item.name}
                  </p>

                </div>

              </Rnd>

            ))}
          </>

          {outfitItems.length === 0 && (

            <div className="absolute top-6 left-6 text-zinc-400">
              Aquí aparecerán las prendas de tu outfit 👀
            </div>

          )}

        </div>

      </section>

      {/* Modal */}
      {showModal && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white p-8 rounded-3xl w-[400px] space-y-4">

            <h2 className="text-2xl font-bold">
              Agregar Prenda
            </h2>

            <input
              type="text"
              placeholder="Nombre prenda"
              value={newClothingName}
              onChange={(e) =>
                setNewClothingName(e.target.value)
              }
              className="w-full border border-zinc-300 rounded-xl p-3"
            />

            <input
              type="text"
              placeholder="URL imagen"
              value={newClothingImage}
              onChange={(e) =>
                setNewClothingImage(e.target.value)
              }
              className="w-full border border-zinc-300 rounded-xl p-3"
            />

            <select
              value={newClothingCategory}
              onChange={(e) =>
                setNewClothingCategory(e.target.value)
              }
              className="w-full border border-zinc-300 rounded-xl p-3"
            >

              {Object.keys(clothes).map((category) => (

                <option key={category}>
                  {category}
                </option>

              ))}

            </select>

            <div className="flex gap-3">

              <button
                onClick={createClothingItem}
                className="flex-1 bg-black text-white py-3 rounded-xl"
              >
                Guardar
              </button>

              <button
                onClick={() => setShowModal(false)}
                className="flex-1 bg-zinc-200 py-3 rounded-xl"
              >
                Cancelar
              </button>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}