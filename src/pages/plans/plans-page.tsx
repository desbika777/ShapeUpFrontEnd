import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { PaginatedResponse, Plan } from '@shapeup/shared';
import { Link } from 'react-router-dom';
import { DataTable } from '@/components/ui/data-table';
import { EmptyState } from '@/components/ui/empty-state';
import { PageHeader } from '@/components/ui/page-header';
import { Pagination } from '@/components/ui/pagination';
import { useAuth } from '@/hooks/use-auth';
import { apiRequest } from '@/lib/api';
import { formatCurrency } from '@/lib/format';
import { useState } from 'react';

export function PlansPage() {
  const { token } = useAuth();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const { data } = useQuery({
    queryKey: ['plans', page],
    queryFn: () => apiRequest<PaginatedResponse<Plan>>(`/plans?page=${page}&pageSize=6`, { method: 'GET' }, token ?? undefined),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest<void>(`/plans/${id}`, { method: 'DELETE' }, token ?? undefined),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['plans'] }),
  });

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Planos" title="Catalogo comercial da academia" description="Gerencie planos, duracao, ticket medio e status de venda com uma operacao organizada e escalavel." action={<Link to="/plans/new" className="rounded-full bg-slateblue px-5 py-3 text-sm font-semibold text-white">Novo plano</Link>} />
      {data?.data.length ? (
        <>
          <DataTable
            columns={[
              { key: 'name', label: 'Plano' },
              { key: 'description', label: 'Descricao' },
              { key: 'price', label: 'Valor', render: (row) => formatCurrency(row.price) },
              { key: 'durationMonths', label: 'Duracao', render: (row) => `${row.durationMonths} meses` },
              { key: 'status', label: 'Status' },
              {
                key: 'actions',
                label: 'Acoes',
                render: (row) => (
                  <div className="flex gap-3 text-sm">
                    <Link className="font-semibold text-teal" to={`/plans/${row.id}/edit`}>Editar</Link>
                    <button className="font-semibold text-rose-500" onClick={() => deleteMutation.mutate(row.id)}>Excluir</button>
                  </div>
                ),
              },
            ]}
            rows={data.data}
          />
          <Pagination page={data.meta.page} totalPages={data.meta.totalPages} onChange={setPage} />
        </>
      ) : (
        <EmptyState title="Nenhum plano cadastrado" description="Crie o primeiro plano comercial para comecar a estruturar a gestao de alunos." />
      )}
    </div>
  );
}
