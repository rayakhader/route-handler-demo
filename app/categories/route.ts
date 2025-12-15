export const dynamic = 'force-static';

export async function GET() {
  const categories = ["Technology", "Health", "Finance"];
  return Response.json({ categories });
}
