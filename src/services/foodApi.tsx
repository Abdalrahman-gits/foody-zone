export async function getAllFood() {
  try {
    const res = await fetch("http://localhost:8000/allData");

    if (!res.ok) throw new Error("fetching problem");

    const data = await res.json();

    return data;
  } catch (err) {
    console.error((err as Error).message);
  }
}
