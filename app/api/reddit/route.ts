export async function GET() {
  const res = await fetch("https://www.reddit.com/r/news.json");
  const data = await res.json();

  return Response.json(
    data.data.children.map((item: any) => ({
      id: item.data.id,
      title: item.data.title,
      author: item.data.author
    }))
  );
}