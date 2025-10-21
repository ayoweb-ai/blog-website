// DOM Elements
const postForm = document.getElementById("postForm");
const postsContainer = document.getElementById("postsContainer");
const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");

// Load saved posts
let posts = JSON.parse(localStorage.getItem("posts")) || [];

// Display posts
function displayPosts() {
  postsContainer.innerHTML = "";

  let searchTerm = searchInput.value.toLowerCase();
  let categoryFilter = filterCategory.value;

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm) ||
      post.content.toLowerCase().includes(searchTerm);
    const matchesCategory =
      categoryFilter === "All" || post.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  if (filteredPosts.length === 0) {
    postsContainer.innerHTML = "<p>No matching posts found.</p>";
    return;
  }

  filteredPosts.forEach((post, index) => {
    const postDiv = document.createElement("div");
    postDiv.classList.add("post");

    postDiv.innerHTML = `
      <h3>${post.title}</h3>
      <small>${post.date}</small>
      <div class="tag">${post.category}</div>
      <p>${post.content}</p>
      <div class="actions">
        <button class="edit" onclick="editPost(${index})">Edit</button>
        <button class="delete" onclick="deletePost(${index})">Delete</button>
      </div>
    `;

    postsContainer.appendChild(postDiv);
  });
}

// Add new post
postForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const content = document.getElementById("content").value.trim();
  const category = document.getElementById("category").value;

  if (!title || !content || !category)
    return alert("Please fill in all fields!");

  const newPost = {
    title,
    content,
    category,
    date: new Date().toLocaleString(),
  };

  posts.unshift(newPost);
  localStorage.setItem("posts", JSON.stringify(posts));
  postForm.reset();
  displayPosts();
});

// Edit post
function editPost(index) {
  const post = posts[index];
  document.getElementById("title").value = post.title;
  document.getElementById("content").value = post.content;
  document.getElementById("category").value = post.category;
  deletePost(index);
}

// Delete post
function deletePost(index) {
  if (confirm("Delete this post?")) {
    posts.splice(index, 1);
    localStorage.setItem("posts", JSON.stringify(posts));
    displayPosts();
  }
}

// Listen to search/filter
searchInput.addEventListener("input", displayPosts);
filterCategory.addEventListener("change", displayPosts);

// Initial display
displayPosts();
