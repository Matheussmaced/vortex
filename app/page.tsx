import { Logo } from "@/components/logo";
import { Profiles } from "@/components/profiles";

export default function ProfileSelection() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8">
      <div className="absolute top-8 left-10"><Logo /></div>
      <div className="text-center">
        <h1 className="font-heading text-3xl font-bold">Quem está assistindo?</h1>
        <p className="mt-1 text-xs text-muted">Escolha um perfil para carregar seus canais favoritos, filmes e animes.</p>
      </div>
      <Profiles />
    </main>
  );
}
