/** Identify PG / co-living inventory from structured property fields. */
export const isPgProperty = (item: any): boolean => {
  if (!item) return false;
  const primaryCategory = [item.category, item.type]
    .map(value => String(value || '').toLowerCase().trim())
    .join(' | ');
  if (/\bpg\b|co[- ]?living|paying guest/.test(primaryCategory)) return true;
  if (/\b(apartment|flat|villa|house|plot|land|commercial)\b/.test(primaryCategory)) return false;

  const secondaryCategory = [item.propertyType, item.propertySubtype]
    .map(value => String(value || '').toLowerCase().trim())
    .join(' | ');
  return /\bpg\b|co[- ]?living|paying guest/.test(secondaryCategory);
};

/** Explicit admin purpose/status wins over title, price, and category text. */
export const isRentPropertyListing = (item: any): boolean => {
  const purpose = String(item?.propertyPurpose || '').toLowerCase().trim();
  if (purpose === 'sale' || purpose === 'buy' || purpose === 'sell') return false;
  if (purpose === 'rent' || purpose === 'lease') return true;

  const status = String(item?.status || '').toLowerCase().trim();
  if (status === 'buy' || status === 'sale' || status === 'sell') return false;
  if (status === 'rent' || status === 'lease') return true;

  return (
    isPgProperty(item) ||
    /\bfor rent\b|\bfor lease\b|rent\/lease/i.test(String(item?.title || '')) ||
    /\/(?:mo|month|yr|year)\b/i.test(String(item?.priceDisplay || ''))
  );
};
