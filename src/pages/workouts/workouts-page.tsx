import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { PaginatedResponse, Workout } from '@shapeup/shared';
import { Link } from 'react-router-dom';
import { DataTable } from '@/components/ui/data-table';
import { EmptyState } from '@/components/ui/empty-state';
import { PageHeader } from '@/components/ui/page-header';
import { Pagination } from '@/components/ui/pagination';
import { useAuth } from '@/hooks/use-auth';
import { apiRequest } from '@/lib/api';
import { formatDate } from '@/lib/format';
import { useState } from 'react';

export function WorkoutsPage() {
  const { token } = useAuth();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const { data } = useQuery({
    queryKey: ['workouts', page],
    queryFn: () => apiRequest<PaginatedResponse<Workout>>(`/workouts?page=${page}&pageSize=6`, { method: 'GET' }, token ?? undefined),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest<void>(`/workouts/${id}`, { method: 'DELETE' }, token ?? undefined),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workouts'] }),
  });

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Treinos" title="Prescricao de treinos" description="Organize treinos por aluno, nivel, periodo e objetivo, com historico claro e operacao padronizada." action={<Link to="/workouts/new" className="rounded-full bg-slateblue px-5 py-3 text-sm font-semibold text-white">Novo treino</Link>} />
      {data?.data.length ? (
        <>
          <DataTable columns={[
            { key: 'title', label: 'Treino' },
            { key: 'studentName', label: 'Aluno' },
            { key: 'level', label: 'Nivel' },
            { key: 'startDate', label: 'Inicio', render: (row) => formatDate(row.startDate) },
            { key: 'endDate', label: 'Fim', render: (row) => formatDate(row.endDate) },
            { key: 'actions', label: 'Acoes', render: (row) => <div className="flex gap-3"><Link className="font-semibold text-teal" to={`/workouts/${row.id}/edit`}>Editar</Link><button className="font-semibold text-rose-500" onClick={() => deleteMutation.mutate(row.id)}>Excluir</button></div> },
          ]} rows={data.data} />
          <Pagination page={data.meta.page} totalPages={data.meta.totalPages} onChange={setPage} />
        </>
      ) : (
        <EmptyState title="Nenhum treino cadastrado" description="Cadastre o primeiro treino para iniciar a prescricao estruturada dos alunos." />
      )}
    </div>
  );
}
