export interface TableHeader {
  name: string;
  type: number | string;
}

export type ColumnKeys =
  | 'col1' | 'col2' | 'col3' | 'col4' | 'col5'
  | 'col6' | 'col7' | 'col8' | 'col9' | 'col10'
  | 'col11' | 'col12' | 'col13' | 'col14' | 'col15'
  | 'col16' | 'col17' | 'col18' | 'col19' | 'col20';

export type TableRow = {
  [K in ColumnKeys]: string;
} & { id: number };

export interface TableProps {
  columns: TableHeader[];
  data: TableRow[];
}