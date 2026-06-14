"use client";

import { useEffect, useState } from "react";
import { Rnd } from "react-rnd";

import { signInWithRedirect } from "firebase/auth";

import { auth, provider } from "../lib/firebase";

export default function Home() {

  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(null);

  const [outfitItems, setOutfitItems] =
    useState<any[]>([]);

  const [savedOutfits, setSavedOutfits] =
    useState<any[]>([]);

  const [showModal, setShowModal] =
    useState(false);

  const [toolsOpen, setToolsOpen] =
    useState(true);

  const [outfitsOpen, setOutfitsOpen] =
    useState(false);

  const [user, setUser] =
    useState<any>(null);

  const [newClothingName, setNewClothingName] =
    useState("");

  const [newClothingImage, setNewClothingImage] =
    useState("");

  const [newClothingCategory, setNewClothingCategory] =
    useState("Tops");

  const handleImageUpload = (
    event: any
  ) => {

    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {

      setNewClothingImage(
        reader.result as string
      );

    };

    reader.readAsDataURL(file);
  };

  const [clothes, setClothes] = useState({

    Tops: [
      {
        id: 1,
        name: "Top blanco H&M largo",
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
      },

      {
        id: 2,
        name: "Top negro Zara",
        image:
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c",
      },
    ],

    "Poleras Oversize": [
      {
        id: 3,
        name: "Polera oversize gris",
        image:
          "https://images.unsplash.com/photo-1523398002811-999ca8dec234",
      },
    ],

    Polerones: [
      {
        id: 4,
        name: "Polerón gris Nike",
        image:
          "https://images.unsplash.com/photo-1503341504253-dff4815485f1",
      },
    ],

    Camisas: [
      {
        id: 5,
        name: "Camisa blanca formal",
        image:
          "https://images.unsplash.com/photo-1603252109303-2751441dd157",
      },
    ],

    Chaquetas: [
      {
        id: 6,
        name: "Chaqueta cuero negra",
        image:
          "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
      },
    ],

    Jeans: [
      {
        id: 7,
        name: "Jeans wide leg azul",
        image:
          "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
      },
    ],

    Zapatos: [
      {
        id: 8,
        name: "Jordan blancas",
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      },
    ],

  });

  useEffect(() => {

    const savedClothes = localStorage.getItem(
      "digital-closet-clothes"
    );

    if (savedClothes) {

      setClothes(JSON.parse(savedClothes));

    }

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "digital-closet-clothes",
      JSON.stringify(clothes)
    );

  }, [clothes]);

  useEffect(() => {

    const saved = localStorage.getItem(
      "digital-closet-outfits"
    );

    if (saved) {

      setSavedOutfits(JSON.parse(saved));

    }

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "digital-closet-outfits",
      JSON.stringify(savedOutfits)
    );

  }, [savedOutfits]);

  const saveOutfit = () => {

    if (outfitItems.length === 0) return;

    const outfitName = prompt(
      "Nombre del outfit"
    );

    if (!outfitName) return;

    const newOutfit = {

      id: Date.now(),

      name: outfitName,

      items: outfitItems

    };

    setSavedOutfits([
      ...savedOutfits,
      newOutfit
    ]);

  };

  const addToOutfit = (item: any) => {



    setOutfitItems([
      ...outfitItems,
      {
        ...item,
        outfitId: crypto.randomUUID(),
        x: 50,
        y: 50,
      },
    ]);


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

    if (
      !newClothingName ||
      !newClothingImage
    ) return;

    const updatedClothes = {
      ...clothes
    };

    updatedClothes[
      newClothingCategory as keyof typeof clothes
    ].push({
      id: Date.now(),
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
                  ].map((item: any) => (

                    <div
                      key={`${category}-${item.id}`}
                      className="flex items-center justify-between gap-2"
                    >

                      <button
                        onClick={() => addToOutfit(item)}
                        className="flex-1 text-left text-sm text-zinc-600 hover:text-black"
                      >

                        • {item.name}

                      </button>

                      <button
                        onClick={() => {

                          const updatedClothes = {
                            ...clothes,
                            [category]: clothes[
                              category as keyof typeof clothes
                            ].filter(
                              (clothing: any) =>
                                clothing.id !== item.id
                            )
                          };

                          setClothes(updatedClothes);

                        }}
                        className="text-red-400 hover:text-red-600 text-sm"
                      >

                        ✕

                      </button>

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

        <div className="mt-8">

          <button
            onClick={() =>
              setOutfitsOpen(!outfitsOpen)
            }
            className={`w-full text-left p-3 rounded-xl transition ${outfitsOpen
                ? "bg-black text-white"
                : "hover:bg-zinc-100"
              }`}
          >

            Mis Outfits

          </button>

          {outfitsOpen && (

            <div className="ml-4 mt-2 space-y-2">

              {savedOutfits.map((outfit) => (

                <div
                  key={outfit.id}
                  className="flex items-center justify-between gap-2"
                >

                  <button
                    onClick={() =>
                      setOutfitItems(outfit.items)
                    }
                    className="flex-1 text-left text-sm text-zinc-600 hover:text-black"
                  >

                    • {outfit.name}

                  </button>

                  <button
                    onClick={() => {

                      const updatedOutfits =
                        savedOutfits.filter(
                          (saved) =>
                            saved.id !== outfit.id
                        );

                      setSavedOutfits(
                        updatedOutfits
                      );

                    }}
                    className="text-red-400 hover:text-red-600 text-sm"
                  >

                    ✕

                  </button>

                </div>

              ))}

            </div>

          )}

        </div>

      </aside>

      {/* Main Area */}
      <section className="flex-1 p-8 flex flex-col">

        <div className="mb-4 flex justify-end">

          <div className="flex gap-3">

            <button
              onClick={() => setOutfitItems([])}
              className="bg-black text-white px-5 py-2 rounded-xl hover:opacity-90 transition"
            >

              Limpiar Outfit

            </button>

            <button
              onClick={saveOutfit}
              className="bg-black text-white px-5 py-2 rounded-xl hover:opacity-90 transition"
            >

              Guardar Outfit

            </button>

          </div>

        </div>

        {/* Outfit Board */}
        <div
          className="w-full h-full bg-white rounded-3xl border-2 border-dashed border-zinc-300 relative overflow-hidden"
        >

          {outfitItems.map((item, index) => (

            <Rnd
              key={item.outfitId}
              size={{
                width: item.width ? item.width : 180,
                height: item.height ? item.height : 220,
              }}
              position={{
                x: item.x,
                y: item.y,
              }}
              bounds="parent"
              disableDragging={false}
              enableResizing={{
                bottomRight: true
              }}
              dragGrid={[1, 1]}
              onDragStop={(e, d) => {

                const updatedItems = [...outfitItems];

                updatedItems[index].x = d.x;
                updatedItems[index].y = d.y;

                setOutfitItems(updatedItems);

              }}

              onResizeStop={(e, direction, ref, delta, position) => {

                const updatedItems = [...outfitItems];

                updatedItems[index].width =
                  parseInt(ref.style.width);

                updatedItems[index].height =
                  parseInt(ref.style.height);

                updatedItems[index].x = position.x;

                updatedItems[index].y = position.y;

                setOutfitItems(updatedItems);

              }}
            >

              <div
                className="w-full h-full cursor-move drag-area"
                onMouseDown={() => {

                  const updatedItems = [...outfitItems];

                  const selectedItem = updatedItems.splice(index, 1)[0];

                  updatedItems.push(selectedItem);

                  setOutfitItems(updatedItems);

                }}
              >

                <img
                  src={item.image}
                  alt={item.name}
                  draggable={false}
                  className="w-full h-full object-contain rounded-xl select-none pointer-events-none"
                />

              </div>

            </Rnd>

          ))}

          {outfitItems.length === 0 && (

            <div className="absolute top-6 left-6 text-zinc-400">

              Aquí aparecerán las prendas de tu outfit 👀

            </div>

          )}

        </div>

      </section>

      {/* Right Tools Panel */}

      <div
        className={`bg-white border-l border-zinc-200 transition-all duration-300 overflow-hidden ${toolsOpen ? "w-72 p-6" : "w-12 p-2"
          }`}
      >

        <button
          onClick={() =>
            setToolsOpen(!toolsOpen)
          }
          className="mb-6 text-zinc-500 hover:text-black"
        >

          {toolsOpen ? ">" : "<"}

        </button>

        {toolsOpen && (

          <div className="space-y-8">

            <div>

              <h2 className="font-bold text-lg mb-4">
                Herramientas
              </h2>

              <a
                href="https://www.remove.bg/es"
                target="_blank"
                className="block w-full bg-black text-white text-center py-3 rounded-xl hover:opacity-90 transition"
              >

                Quitar Fondos

              </a>

            </div>

            <div>

              <h2 className="font-bold text-lg mb-4">
                Ideas
              </h2>

              <button
                className="w-full bg-zinc-200 py-3 rounded-xl"
              >

                Pinterest próximamente 👀

              </button>

            </div>

          </div>

        )}

      </div>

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

            <div className="border border-dashed border-zinc-300 rounded-xl p-4">

              <p className="text-sm text-zinc-500 mb-3">

                O subir desde dispositivo

              </p>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full text-sm"
              />

            </div>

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