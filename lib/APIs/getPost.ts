export async function getPost(post_id: string) {
    const baseUrl = process.env.NEXT_PUBLIC_URL || 'https://infinite-thread.vercel.app';
     
    try {
        const req = await fetch(`${baseUrl}/api/fetchPost?p_id=${post_id}`);

        // Check if the response is not JSON
        const contentType = req.headers.get('content-type');
        if (contentType && contentType.indexOf('application/json') === -1) {
            throw new Error('Expected JSON, got something else');
        }

        if (!req.ok) {
            const errorText = await req.text(); // Get the full error message
            throw new Error(`Error: ${req.statusText}, Details: ${errorText}`);
        }

        const result = await req.json(); // Parse JSON response
        return { data: result };
    } catch (error) {
        console.error('Error fetching post:', error);
        throw new Error('Something went wrong when fetching the post');
    }
}
