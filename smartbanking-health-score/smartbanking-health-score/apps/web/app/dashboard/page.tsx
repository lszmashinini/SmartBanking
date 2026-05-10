async function getScore() {
  const res = await fetch("http://localhost:4000/v1/sample-score", {
    cache: "no-store"
  });

  return res.json();
}

export default async function DashboardPage() {
  const data = await getScore();

  return (
    <main style={{padding: 40, fontFamily: "Arial"}}>
      <h1>SmartBank Financial Health Score™</h1>
      <h2>{data.healthScore}/100</h2>
      <p>Category: {data.category}</p>

      <pre>
        {JSON.stringify(data.pillarScores, null, 2)}
      </pre>
    </main>
  );
}
