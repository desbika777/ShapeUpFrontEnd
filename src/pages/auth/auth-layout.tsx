import { ArrowRight, ShieldCheck } from 'lucide-react';
import type { PropsWithChildren } from 'react';
import { Link } from 'react-router-dom';

export function AuthLayout({ children }: PropsWithChildren) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
      <section className="hidden bg-slateblue p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-mint to-teal text-slateblue">
            <ShieldCheck size={28} />
          </div>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.35em] text-mint">Sistema ShapeUp</p>
          <h1 className="mt-5 max-w-lg font-display text-5xl font-semibold leading-tight">Organizacao, performance e evolucao para academias que operam em alto nivel.</h1>
          <p className="mt-5 max-w-md text-base text-white/70">Gerencie alunos, planos, treinos e indicadores com autenticacao segura, fluxos claros e uma interface refinada.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/12 bg-white/8 p-5">
            <p className="text-sm text-white/65">Gestao inteligente</p>
            <p className="mt-3 text-2xl font-semibold">3 CRUDs completos</p>
          </div>
          <div className="rounded-3xl border border-white/12 bg-white/8 p-5">
            <p className="text-sm text-white/65">Camada segura</p>
            <p className="mt-3 text-2xl font-semibold">JWT + validacoes</p>
          </div>
        </div>
      </section>
      <section className="flex items-center justify-center bg-hero-mesh p-5">
        <div className="w-full max-w-xl animate-fade-up rounded-[36px] border border-white/65 bg-white/88 p-8 shadow-panel backdrop-blur">
          <div className="mb-8 flex items-center justify-between">
            <Link to="/login" className="font-display text-2xl font-semibold text-slateblue">ShapeUp</Link>
            <Link to="/register" className="inline-flex items-center gap-2 rounded-full bg-slateblue px-4 py-2 text-sm font-semibold text-white">
              Criar acesso <ArrowRight size={16} />
            </Link>
          </div>
          {children}
        </div>
      </section>
    </div>
  );
}
