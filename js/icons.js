const paths = {
  home: "M3 11 12 3l9 8M5 10v11h5v-7h4v7h5V10",
  trophy:
    "M6 3h12v5a6 6 0 0 1-12 0ZM6 5H2q0 7 6 7M18 5h4q0 7-6 7M12 14v6M7 21h10",
  expand: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
  shrink: "M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3",
  play: "M6 3v18l15-9z",
  close: "M5 5l14 14M5 19 19 5",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  plus: "M5 12h14M12 5v14",
};
export function icon(name) {
  return `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
