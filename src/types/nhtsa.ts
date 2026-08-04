export interface DecodeResult {
  Value: string | null;
  ValueId: string | null;
  Variable: string;
  VariableId: number;
}

export interface DecodeVinResponse {
  Count: number;
  Message: string;
  SearchCriteria: string;
  Results: DecodeResult[];
}

export interface VehicleVariable {
  ID: number;
  Name: string;
  Description: string | null;
  DataType: string | null;
  GroupName: string | null;
}

export interface VehicleVariablesResponse {
  Count: number;
  Message: string;
  Results: VehicleVariable[];
}