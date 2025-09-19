import { useState, useEffect } from "react";
import api from "../services/api";
import type { GetCharacter } from "../types/GET";

export function useGetCharacter(id: number) {
    const [data, setData] = useState<GetCharacter | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;

        let cancel = false;

        const fetchCharacter = async () => {
            try {
                setLoading(true);
                const response = await api.get<GetCharacter>(`${id}`);
                if (!cancel) {
                    setData(response.data);
                    setError(null); // limpia error anterior si hubo
                }
            } catch (err: any) {
                if (!cancel) {
                    setError(err.message || "Error desconocido");
                    setData(null); // limpia data si hubo error
                }
            } finally {
                if (!cancel) {
                    setLoading(false);
                }
            }
        };

        fetchCharacter();

        return () => {
            cancel = true;
        };
    }, [id]);

    return { data, loading, error };
}

