import { describe, expect, it } from "vitest";

const baseUrl = process.env.VITE_BASE_URL || "http://127.0.0.1:3005";

describe("Página inicial e rotas", () => {
  it('retorna 200 e exibe "Em Construção" na home', async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Em Construção");
  });

  it("retorna 404 para um endereço que não existe", async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
