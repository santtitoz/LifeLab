export default async function ProfilePage() {
  // Simula um delay de 2 segundos para testar o loading
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <div className="hidden">
      <h1>Esta página nunca será exibida.</h1>
    </div>
  );
}
