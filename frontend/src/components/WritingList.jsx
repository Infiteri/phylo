import { useEffect, useState } from "react"
import { DB_URL } from "../utils/vars"
import Writing from "./Writing";

export default function WritingList({ user, refreshTrigger }) {
   const [writings, setWritings] = useState([])

    useEffect(() => {
        async function load() {
            try {
                const result = await fetch(DB_URL + "/api/v1/writing/get-all", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ id: user.id })
                });

                const data = await result.json();
                setWritings(data)

            } catch (error) {
                console.error("Error loading writings:", error);
            }
        }

        load();
    }, [refreshTrigger]);

    async function onDelete(userId, name) {
        try {
            const result = await fetch(DB_URL + `/api/v1/writing/delete?name=${name}`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: userId })
            });

            if (result.status === 200) {
                // Remove from UI
                setWritings(writings.filter(w => w.name !== name))
            }
        } catch (error) {
            console.error("Error deleting writing:", error);
        }   
    }

    return <div className="flex flex-col gap-4 px-10">

        {
            writings.map((w, i) => (<Writing data={w} key={i} onDelete={(ui, nm) => onDelete(ui, nm)} />))
        }

    </div>
}