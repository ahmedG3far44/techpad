export function categoryPath(name: string) {
  return `/category/${name.trim().toLocaleLowerCase().replace(/\s+/g, "-")}`;
}
