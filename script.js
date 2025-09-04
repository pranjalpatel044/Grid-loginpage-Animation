// Generate grid
const grid = document.querySelector('.grid');
const cols = Math.floor(window.innerWidth / 62);
const rows = Math.floor(window.innerHeight / 62);

for (let i = 0; i < cols * rows; i++) {
  const cell = document.createElement('div');
  grid.appendChild(cell);
}

const cells = document.querySelectorAll('.grid div');

// Cursor hover glow
document.addEventListener('mousemove', e => {
  const x = Math.floor(e.clientX / 62);
  const y = Math.floor(e.clientY / 62);
  const index = y * cols + x;

  if (cells[index]) {
    cells[index].classList.add('active');
    setTimeout(() => {
      cells[index].classList.remove('active');
    }, 500);
  }
});

// Tab switching with animation
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

loginBtn.addEventListener("click", () => {
  loginBtn.classList.add("active");
  signupBtn.classList.remove("active");
  loginForm.classList.add("active");
  signupForm.classList.remove("active");
});

signupBtn.addEventListener("click", () => {
  signupBtn.classList.add("active");
  loginBtn.classList.remove("active");
  signupForm.classList.add("active");
  loginForm.classList.remove("active");
});
