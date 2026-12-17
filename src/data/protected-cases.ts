export type ProtectedCase = {
  slug: string;
  title: string;
  cover: string;
  protected: true;
};

export const protectedCases: ProtectedCase[] = [
  {
    slug: "weg-editor-de-texto",
    title: "WEG - Editor de Texto",
    cover: "/assets/cases/covers/weg-editor-de-texto.jpg",
    protected: true,
  },
  {
    slug: "weg-meus-clientes",
    title: "WEG - Meus clientes",
    cover: "/assets/cases/covers/weg-meus-clientes.jpg",
    protected: true,
  },
];
