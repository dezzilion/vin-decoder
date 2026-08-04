import type {
  DecodeVinResponse,
  VehicleVariablesResponse,
} from '../types/nhtsa';

const API_URL = 'https://vpic.nhtsa.dot.gov/api/vehicles';

export async function decodeVin(
  vin: string,
  signal?: AbortSignal,
): Promise<DecodeVinResponse> {
  const response = await fetch(
    `${API_URL}/decodevin/${encodeURIComponent(vin)}?format=json`,
    { signal },
  );

  if (!response.ok) {
    throw new Error(`Помилка сервера: ${response.status}`);
  }

  const data = (await response.json()) as DecodeVinResponse;

  if (!Array.isArray(data.Results)) {
    throw new Error('API повернув дані у невідомому форматі');
  }

  return data;
}

export async function getVehicleVariables(
  signal?: AbortSignal,
): Promise<VehicleVariablesResponse> {
  const response = await fetch(
    `${API_URL}/getvehiclevariablelist?format=json`,
    { signal },
  );

  if (!response.ok) {
    throw new Error(`Помилка сервера: ${response.status}`);
  }

  const data =
    (await response.json()) as VehicleVariablesResponse;

  if (!Array.isArray(data.Results)) {
    throw new Error('API повернув дані у невідомому форматі');
  }

  return data;
}