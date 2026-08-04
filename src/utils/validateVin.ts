export function validateVin(value: string): string | null {
  const vin = value.trim().toUpperCase();

  if (!vin) {
    return 'Введіть VIN-код';
  }

  if (vin.length > 17) {
    return 'VIN-код не може містити більше 17 символів';
  }

  if (!/^[A-HJ-NPR-Z0-9]+$/.test(vin)) {
    return 'VIN може містити лише латинські літери та цифри без I, O і Q';
  }

  return null;
}