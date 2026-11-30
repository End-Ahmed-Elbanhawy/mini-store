export const pick = (obj = {}, keys) => {
  return Object.fromEntries(
    Object.entries(obj).filter(
      ([key, value]) => keys.includes(key) && value !== undefined,
    ),
  );
};
