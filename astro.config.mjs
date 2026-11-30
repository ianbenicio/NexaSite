import { defineConfig } from "astro/config";

// Domínio principal: nexaie.com.br.
export default defineConfig({
  site: "https://nexaie.com.br",
  trailingSlash: "ignore",
  build: { format: "directory" },
  // Rotas antigas (antes do menu "Redes escolares" e "Conteúdos").
  redirects: {
    "/redes-publicas": "/redes-escolares/rede-publica",
    "/escolas": "/redes-escolares/escolas-particulares",
    "/workshops": "/conteudos",
    "/metodo": "/servicos",
  },
});
