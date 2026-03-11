import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { PaginatedResponse, Student } from '@shapeup/shared';
import { Link } from 'react-router-dom';
import { DataTable } from '@/components/ui/data-table';
import { EmptyState } from '@/components/ui/empty-state';
import { PageHeader } from '@/components/ui/page-header';
import { Pagination } from '@/components/ui/pagination';
import { useAuth } from '@/hooks/use-auth';
import { apiRequest } from '@/lib/api';
import { useState } from 'react';

export function StudentsPage() {
  const { token } = useAuth();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const { data } = useQuery({
    queryKey: ['students', page],
    queryFn: () => apiRequest<PaginatedResponse<Student>>(`/students?page=${page}&pageSize=6`, { method: 'GET' }, token ?? undefined),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest<void>(`/students/${id}`, { method: 'DELETE' }, token ?? undefined),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['students'] }),
  });

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Alunos" title="Carteira de alunos" description="Centralize dados cadastrais, objetivos, plano atual e situacao operacional dos alunos." action={<Link to="/students/new" className="rounded-full bg-slateblue px-5 py-3 text-sm font-semibold text-white">Novo aluno</Link>} />
      {data?.data.length ? (
        <>
          <DataTable columns={[
            { key: 'name', label: 'Aluno' },
            { key: 'email', label: 'E-mail' },
            { key: 'goal', label: 'Objetivo' },
            { key: 'planName', label: 'Plano' },
            { key: 'status', label: 'Status' },
            { key: 'actions', label: 'Acoes', render: (row) => <div className="flex gap-3"><Link className="font-semibold text-teal" to={`/students/${row.id}/edit`}>Editar</Link><button className="font-semibold text-rose-500" onClick={() => deleteMutation.mutate(row.id)}>Excluir</button></div> },
          ]} rows={data.data} />
          <Pagination page={data.meta.page} totalPages={data.meta.totalPages} onChange={setPage} />
        </>
      ) : (
        <EmptyState title="Nenhum aluno cadastrado" description="Cadastre o primeiro aluno para iniciar a operacao da academia." />
      )}
    </div>
  );
}
