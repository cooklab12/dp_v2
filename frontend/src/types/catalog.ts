// Catalog types matching backend models

export interface Column {
  name: string;
  dataType: string;
  description: string;
  isPrimaryKey: boolean;
  isNullable: boolean;
  classification: string | null;
}

export interface Table {
  id: string;
  name: string;
  domain: string;
  description: string;
  owner: string;
  rowCount: number;
  lastUpdated: string;
  tags: string[];
  columns: Column[];
}

export interface Domain {
  id: string;
  name: string;
  description: string;
  tableCount: number;
}

export interface SampleDataRow {
  [key: string]: string;
}
