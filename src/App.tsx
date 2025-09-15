import './index.css'
import { useState, useCallback } from 'react'
import { Header } from './Header'
import { Table } from './Table'
import { UserFeedback } from './UserFeedback'
import { useFetch } from './hooks/useFetch'
import type { TableHeader, TableRow } from './types'

function App() {
  const [sort, setSort] = useState<{ column: string; sequence: 'Ascending' | 'Descending' | null }[]>([]);
  const { data: tableInfo, loading: infoLoading, error: infoError } = useFetch<{ columns: TableHeader[] }>('/api/tableinfo');
  const { data: tableData, loading: dataLoading, error: dataError, refetch } = useFetch<{ count: number, rows: TableRow[] }>('/api/data', {
    method: 'POST',
    body: { start: 0, limit: 100000, sort: sort ?? [] }
  });
  
  const handleSortChange = useCallback(
    (column: string) => {
      setSort((prevSort) => {
        const newSort = [...prevSort];
        const index = newSort.findIndex((s) => s.column === column);
  
        if (index >= 0) {
          if (newSort[index].sequence === 'Ascending') newSort[index].sequence = 'Descending';
          else if (newSort[index].sequence === 'Descending') newSort.splice(index, 1);
        } else {
          newSort.push({ column, sequence: 'Ascending' });
        }
  
        // Refetch with updated sort
        refetch({
          method: 'POST',
          body: { start: 0, limit: 100000, sort: newSort },
        });
  
        return newSort;
      });
    },
    [refetch]
  );

  const formattedColumns = () => {
    return tableInfo.columns.filter(column => column.name !== 'id')
  }

  return (
    <>
      <Header />
      <main className="max-w-[1280px] mx-auto p-4 mt-[55px]">

        {(infoError || dataError) && <UserFeedback message="There was an error loading the data" />}
        {(infoLoading || dataLoading && (!infoError && !dataError)) && <UserFeedback message="Loading data..." loading={true} />}
        
        {tableInfo && tableData && (!dataLoading && !infoLoading) && (
          <Table
            columns={formattedColumns()}
            data={tableData.rows}
            sort={sort}
            onSortChange={handleSortChange}
            count={tableData.count}
          />
        )}
      </main>
    </>
  )
}

export default App
