import { Suspense } from "react";
import PageConfetti from "./confetti";

export const dynamic = "force-dynamic";

async function getTotalContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1",
      { cache: "no-store" },
    );

    if (!response.ok) return null;

    const total = response.headers.get("x-pagination-total-rows");
    return total ? Number(total) : null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  const totalContents = await getTotalContents();

  return (
    <strong>
      {totalContents !== null
        ? totalContents.toLocaleString("pt-BR")
        : "indisponível no momento"}
    </strong>
  );
}

export default function Home() {
  return (
    <main className="container">
      <PageConfetti />
      <h1>Home Quebrada</h1>
      <p className="description">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="stats">
        Total de conteúdos publicados no TabNews:{" "}
        <Suspense fallback={<strong>carregando...</strong>}>
          <TotalContents />
        </Suspense>
      </p>
      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
        className="link"
      >
        Acessar o site oficial do TabNews
      </a>
    </main>
  );
}
