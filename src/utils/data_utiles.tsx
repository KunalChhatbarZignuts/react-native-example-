export const withOpacity = (hex: string, opacity: number) =>
    `rgba(${parseInt(hex.slice(1, 3), 16)},
          ${parseInt(hex.slice(3, 5), 16)},
          ${parseInt(hex.slice(5, 7), 16)},
          ${opacity})`;

export const sleep = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));
