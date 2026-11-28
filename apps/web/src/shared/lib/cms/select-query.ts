export const selectQuery = (fields: readonly string[]) =>
  Object.fromEntries(fields.map((field) => [`select[${field}]`, true]))
