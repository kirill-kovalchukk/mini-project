const BASE_URL = "http://localhost:3000/";

export async function getCommentsByPostId(postId) {
  
}

export async function getPosts() {
  const response = await fetch(`${BASE_URL}posts`);
  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }
  return await response.json();
}

export async function getPostById(id) {

}

export async function createComment(postId, text) {

}
