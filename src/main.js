import { getPosts } from "./api.js";

const postContainer = document.getElementById("app");


function renderPosts(posts){
    console.log(posts);
   postContainer.innerHTML = posts.map(post => `
        <div class="col-md-4">
            <div class="post card card-body">
                <h2 class="card-title">${post.title}</h2>
                <p class="card-text">${post.body}</p>
                <button class="btn btn-primary">View Comments</button>
                <a href="post.html?id={{post.id}}" class="btn btn-primary">Read more</a>

            </div>
        </div>
    `).join("");
}

async function startApp(params) {
 const posts = await getPosts ();
 renderPosts(posts);   
}

startApp();