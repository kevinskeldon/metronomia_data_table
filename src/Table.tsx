
import React, {useEffect, useRef, useState, useMemo} from 'react'
import type { TableHeader, TableRow } from './types'
import { useVirtualizer } from '@tanstack/react-virtual'
import { TableSelectedRows } from './TableSelectedRows'
import { ContextMenu } from './ContextMenu'

type SortItem = {
  column: string;
  sequence: 'Ascending' | 'Descending' | null;
}

interface TableProps {
  columns: TableHeader[];
  data: TableRow[] | null | undefined;
  count: number;
  height?: number;
  sort: SortItem[] | [];
  onSortChange?: (column: string, sequence: 'Ascending' | 'Descending' | null) => void;
}

export const Table: React.FC<TableProps> = ({ columns, data, height = 300, onSortChange, sort, count }) => {
  const parentRef = React.useRef<HTMLDivElement | null>(null);
  const validData = Array.isArray(data) ? data : [];
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());

  if (validData.length === 0) {
    return <div className="p-4 text-gray-500">No data available.</div>;
  }

  const renderSortIcon = (column: string) => {
    const sortObj = sort.find((s) => s.column === column);
    if (!sortObj) return null;
    if (sortObj.sequence === 'Ascending') return '▲';
    if (sortObj.sequence === 'Descending') return '▼';
    return null;
  };

  const toggleRowSelection = (id: number) => {
    setSelectedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const selectedRowObjects = useMemo(
    () => validData.filter((row) => selectedRows.has(row.id)),
    [selectedRows, validData]
  );

  const rowSizes = useRef<Map<number, number>>(new Map());

  const rowVirtualizer = useVirtualizer({
    count: validData.length,
    getScrollElement: () => parentRef.current,
    estimateSize: (index) => rowSizes.current.get(index) ?? 70,
    overscan: 5,
  });

  const handleClearSelection = () => setSelectedRows(new Set());

  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    row: TableRow | null;
  } | null>(null);

  const handleContextMenu = (event: React.MouseEvent, row: TableRow) => {
    event.preventDefault()
    setContextMenu({
      x: event.clientX,
      y: event.clientY,
      row,
    });
  };

  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    if (contextMenu) window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, [contextMenu]);

  // mock menu item data
  const contextMenuItems = [
    {
      id: 1,
      text: 'Export row'
    },
    {
      id: 2,
      text: 'Export all selected rows'
    },
    {
      id: 3,
      text: 'Delete row'
    },
    {
      id: 4,
      text: 'Delete all selected rows'
    }
  ]

  // mock function to demo context menu
  const onHandleMenuAction = () => {
    console.log('ACTION')
  }

  return (
    <>
      <div ref={parentRef} className="overflow-auto relative mb-8" style={{ height }}>
        <div className="flex text-xs text-gray-700 uppercase sticky top-0 z-10">
          <div className="px-6 py-3 flex-1 tex-sm font-bold bg-gray-200 min-w-[50px]"></div>
          {columns.map((col) => {
            return (
              <div
                key={col.name}
                className="px-6 py-3 flex-1 text-sm font-bold bg-gray-200 min-w-[150px] cursor-pointer"
                onClick={() => onSortChange?.(col.name)}
                role="button"
              >
                {col.name} {renderSortIcon(col.name)}
              </div>
            );
          })}
        </div>
        {/* Virtualized Rows */}
        <div style={{ height: rowVirtualizer.getTotalSize(), position: 'relative' }}>
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const row = validData[virtualRow.index];
            if (!row) return null;
            return (
              <div
                key={row.id}
                onContextMenu={(e) => handleContextMenu(e, row)}
                className="flex absolute w-full hover:bg-gray-50"
                ref={(el) => {
                  if (el) {
                    const height = el.getBoundingClientRect().height;
                    if (rowSizes.current.get(virtualRow.index) !== height) {
                      rowSizes.current.set(virtualRow.index, height);
                      rowVirtualizer.measure();
                    }
                  }
                }}
                style={{ top: virtualRow.start }}
              >
                <div className="text-xs px-6 py-2 flex-1 min-w-[50px] bg-white">
                  <input 
                    type="checkbox"
                    id={`select-${row.id}`}
                    checked={selectedRows.has(row.id)}
                    onChange={() => toggleRowSelection(row.id)} />
                </div>
                {columns.map((col) => (
                  <div key={col.name} className="text-xs px-6 py-2 flex-1 min-w-[150px] bg-white">
                    {row[col.name as keyof TableRow] ?? ''}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
      <TableSelectedRows 
        selectedRows={selectedRowObjects} 
        totalRows={count} 
        clearSelection={handleClearSelection}
      />
      {contextMenu && (
        <ContextMenu 
          contextMenuPos={{x: contextMenu.x, y: contextMenu.y}} 
          menuItems={contextMenuItems} 
          contextMenuAction={onHandleMenuAction}
        />
      )}
    </>
  );
};
