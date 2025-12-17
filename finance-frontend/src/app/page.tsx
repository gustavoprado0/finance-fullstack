'use client'

import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  function handleCleanCount() {
    setCount(0)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex flex-col items-center justify-center gap-2">
        <Button onClick={() => setCount(count + 1)} size={'sm'} className="w-full cursor-pointer bg-white text-gray-900 border hover:text-white">Clicar</Button>
        <p>Contagem de cliques {count}</p>
        <div>
          <Button onClick={handleCleanCount}>Limpar Contagens de Cliques</Button>
        </div>
      </div>
    </div>

  );
}
