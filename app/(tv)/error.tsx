"use client";

export default function ErrorScreen({ retry }: { retry: () => void }) {
  return (
    <div className="p-7">
      <p className="mb-3 text-sm">Não foi possível carregar o catálogo. Verifique a internet.</p>
      <button onClick={() => retry()} data-autofocus className="btn bg-accent text-black">Tentar de novo</button>
    </div>
  );
}
