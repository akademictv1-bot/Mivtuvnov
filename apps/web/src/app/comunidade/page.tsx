'use client';
import { useReports } from '@/components/Providers';

// TODO(supabase): feed Notícias/Dicas (community_posts_public, paginado) + escrever post (vai para moderação).
export default function Comunidade() {
  const { online } = useReports();
  return (
    <div className="mx-auto max-w-xl space-y-3 py-16 text-center">
      <h1 className="text-3xl font-bold">Comunidade</h1>
      <p className="text-lg text-muted">
        {online ? 'Secção em desenvolvimento. Fica atento.' : 'Parece que estás offline. Liga-te à internet para acompanhar as novidades da comunidade.'}
      </p>
    </div>
  );
}
