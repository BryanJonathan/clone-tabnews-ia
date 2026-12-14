import Confetti from "./confetti";

async function getTotalContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new",
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const totalContents = await getTotalContents();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
        padding: "2rem",
        textAlign: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <Confetti />

      <h1>Em Construção 🚧</h1>

      <p style={{ maxWidth: "40rem", fontSize: "1.25rem", lineHeight: 1.5 }}>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>

      <p>
        {totalContents !== null ? (
          <>
            <strong>{totalContents.toLocaleString("pt-BR")}</strong> conteúdos
            publicados no TabNews
          </>
        ) : (
          "Não foi possível carregar o total de conteúdos publicados no TabNews"
        )}
      </p>

      <a href="https://www.tabnews.com.br">Acesse o TabNews oficial</a>
    </main>
  );
}
