import { useState } from "react";
import { getRandomIntInclusive } from '../utils/generateRangeNumber'; // o donde esté definida
import { useGetCharacter } from "../hooks/useGetCharacter";



function DragonBallapi() {
    const [id, setId] = useState<number>(() => getRandomIntInclusive(1, 826));
    const { data, loading, error } = useGetCharacter(id);

    const handleNewCharacter = () => {
        const newId = getRandomIntInclusive(1, 30);
        setId(newId);
    };





   return( <div className="min-h-screen  flex flex-col items-center justify-center p-4 bg-[url(https://images.wallpapersden.com/image/download/kame-house-dragon-ball-z_a2llbmaUmZqaraWkpJRoZWhnrWZsZWs.jpg)] bg-cover bg-center bg-no-repeat">
        <button
            className="mb-8 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded shadow-lg transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer"
            onClick={handleNewCharacter}
        >
            Generar nuevo personaje
        </button>

        {loading && (
            <p className="text-lg text-blue-800 font-medium animate-pulse">🔄 Cargando...</p>
        )}

        {error && (
            <p className="text-red-600 bg-red-100 px-4 py-2 rounded shadow text-sm font-semibold">
                Error: {error}
            </p>
        )}

        {data && (
            <div className="bg-red-400 rounded-xl shadow-lg p-6 w-full max-w-sm text-center animate-fade-in">
                <img
                    src={data.image}
                    alt={data.name}
                    className="w-70 h-100 mx-auto   shadow-md bg-yellow-500"
                />
                <h2 className="mt-4 text-2xl font-bold text-gray-800">{data.name}</h2>
                <p className="text-yellow-400 font-semibold mt-2"> Ki: {data.ki}</p>
            </div>
        )}
    </div>)
}

export default DragonBallapi