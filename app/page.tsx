import { Logo } from "@/components/logo";
import { Profiles } from "@/components/profiles";

export default function ProfileSelection() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 px-4 py-20">
      <div className="absolute top-6 left-4 md:top-8 md:left-10"><Logo /></div>
      <div className="text-center">
        <h1 className="font-heading text-2xl font-bold md:text-3xl">Quem está assistindo?</h1>
        <p className="mt-1 text-xs text-muted">Escolha um perfil para carregar seus canais favoritos, filmes e animes.</p>
      </div>
      <Profiles />
    </main>
  );
}
