export async function GET(request, { params }) {
	const { id } = await params
	//req.query.id If you've used the Pages Router, you might remember:
	return Response.json({
		id,
	})
}
