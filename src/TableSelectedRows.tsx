import { JSX } from 'react'
import type { TableRow } from './types'

type TableSelectedRowsProps = {
  selectedRows: TableRow[];
  totalRows: number;
  clearSelection: () => void
};

export const TableSelectedRows = ({selectedRows, totalRows, clearSelection}: TableSelectedRowsProps):JSX.Element => {
  return selectedRows.length > 0 ? (
    <div>
      <div className="flex items-center gap-8 mb-2">
        <p className="text-sm">Selected rows : {selectedRows.length} of {totalRows}</p>
        <button 
          type="button" 
          className="p-0 text-blue-700 text-sm underline cursor-pointer"
          onClick={clearSelection}
        >
          Clear selection
        </button>
      </div>
      <div className="bg-white w-full p-2 rounded-md shadow-sm">
        {selectedRows.map((row, index) => (
          <div key={index} className="flex items-center gap-4">
            <p className="text-sm">ID: {row.id}</p>
            <p className="text-sm">Col1: {row.col1}</p>
            <p className="text-sm">Col2: {row.col2}...</p>
          </div>
        ))}
      </div>
    </div>
  ) : (
    <p className="text-sm">No rows selected</p>
  );
}