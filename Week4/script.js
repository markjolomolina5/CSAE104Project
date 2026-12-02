<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>PINMILAPIL NATIONAL HIGH SCHOOL</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <!-- SPLASH SCREEN (2 seconds, CSS only) -->
  <div id="splash" class="splash" role="status" aria-label="Loading">
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaNO6EZSB5v_lxug-3Jfk44-GjUW7NED9FfS60PCPKbBjJE9s5r6VWk50&s=10" alt="Pinmilapil National High School logo" class="splash-logo" width="96" height="96">
    <p class="splash-name">PINMILAPIL NATIONAL HIGH SCHOOL</p>
    <div class="loader"></div>
  </div>

  <header>
    <div class="brand">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaNO6EZSB5v_lxug-3Jfk44-GjUW7NED9FfS60PCPKbBjJE9s5r6VWk50&s=10" alt="Pinmilapil National High School logo" class="logo" width="42" height="42">
      <h1>PINMILAPIL NATIONAL HIGH SCHOOL</h1>
    </div>
    <nav aria-label="Main">
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#notices">Notices</a></li>
        <li><a href="#deadlines">Deadlines</a></li>
        <li><a href="#submit">Post a notice</a></li>
        <li id="openLogin"><button type="button" class="nav-link">Login</button></li>
        <li id="userGreeting" class="greeting hidden"></li>
        <li id="logout" class="hidden"><button type="button" class="nav-link">Log out</button></li>
        <li><button type="button" id="themeToggle" class="nav-link">Dark</button></li>
      </ul>
    </nav>
  </header>

  <main>
    <!-- WELCOME PLATE with search -->
    <section id="home" class="hero">
      <p id="heroDate" class="hero-date"></p>
      <h2 id="heroTitle">Welcome, ka-PNHS!</h2>
      <p class="hero-text">Announcements, deadlines and events for Pinmilapil National High School, all in one place.</p>

      <div class="search" role="search">
        <label for="search" class="sr-only">Search notices and deadlines</label>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input type="search" id="search" placeholder="Search notices and deadlines" autocomplete="off">
      </div>

      <div class="chips" aria-label="Filter by category">
        <button type="button" class="chip active" data-q="">All</button>
        <button type="button" class="chip" data-q="Academic">Academic</button>
        <button type="button" class="chip" data-q="Event">Event</button>
        <button type="button" class="chip" data-q="General">General</button>
      </div>

      <p id="searchInfo" class="search-info" aria-live="polite"></p>
    </section>

    <!-- NOTICES (timeline) and DEADLINES, side by side on wide screens -->
    <div class="board">
      <section id="notices">
        <h2>Notices</h2>

        <article class="notice">
          <time datetime="2026-11-14">14 November 2026</time>
          <h3>Enrolment Schedule Released</h3>
          <p>The enrolment schedule for next term is now available. Check your assigned date and time before the deadline.</p>
          <span class="tag">Academic</span>
        </article>

        <article class="notice">
          <time datetime="2026-11-13">13 November 2026</time>
          <h3>Library Extended Hours During Finals</h3>
          <p>The library will stay open until 10 PM on weekdays during finals week. Bring your school ID at the entrance.</p>
          <span class="tag">Academic</span>
        </article>

        <article class="notice">
          <time datetime="2026-11-12">12 November 2026</time>
          <h3>Computer Lab Maintenance on Saturday</h3>
          <p>The computer laboratories will be closed this Saturday for system updates. Regular schedules resume on Monday.</p>
          <span class="tag">General</span>
        </article>
      </section>

      <section id="deadlines">
        <h2>Upcoming deadlines</h2>

        <h3>Categories</h3>
        <ul>
          <li>Academic</li>
          <li>Event</li>
          <li>General</li>
        </ul>

        <table>
          <caption>Deadlines this month</caption>
          <thead>
            <tr><th scope="col">Activity</th><th scope="col">Date</th></tr>
          </thead>
          <tbody>
            <tr><td>Enrolment ends</td><td>20 January</td></tr>
            <tr><td>Programming contest registration</td><td>25 January</td></tr>
          </tbody>
        </table>
      </section>
    </div>

    <section id="submit">
      <h2>Post a notice</h2>
      <form action="#" method="post" class="post-form">
        <p class="full">
          <label for="title">Title</label>
          <input type="text" id="title" name="title" required maxlength="100">
        </p>
        <p>
          <label for="category">Category</label>
          <select id="category" name="category">
            <option value="academic">Academic</option>
            <option value="event">Event</option>
            <option value="general">General</option>
          </select>
        </p>
        <p>
          <label for="date">Date</label>
          <input type="date" id="date" name="date">
        </p>
        <p class="full">
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="4" required></textarea>
        </p>
        <p class="full">
          <label for="email">Your email</label>
          <input type="email" id="email" name="email" required>
        </p>
        <button type="submit">Post notice</button>
      </form>
    </section>
  </main>

  <footer>
    <p>&copy; 2026 PINMILAPIL NATIONAL HIGH SCHOOL</p>
  </footer>

  <!-- LOGIN PAGE: when open, it is the only thing on screen (Register is a choice inside it) -->
  <section id="authPage" class="auth-page hidden" aria-label="Account">
    <div class="auth-card">
      <button type="button" id="backHome" class="back-btn">&larr; Back to home</button>
      <p class="auth-school">Pinmilapil National High School</p>

      <form id="logForm" class="auth-form">
        <h2>Log in</h2>
        <input name="email" type="email" placeholder="Email" required>
        <input name="password" type="password" placeholder="Password" required>
        <button type="submit">Log in</button>
        <p id="logMsg" class="message"></p>
        <a href="#" id="toRegister" class="switch">Don't have an account? <strong>Register</strong></a>
      </form>

      <form id="regForm" class="auth-form hidden">
        <h2>Create account</h2>
        <input name="name" placeholder="Name" required>
        <input name="email" type="email" placeholder="Email" required>
        <input name="password" type="password" placeholder="Password (8+ characters)" required>
        <input name="confirm" type="password" placeholder="Confirm password" required>
        <button type="submit">Register</button>
        <p id="regMsg" class="message"></p>
        <a href="#" id="toLogin" class="switch">I have an account</a>
      </form>
    </div>
  </section>

  <script src="script.js"></script>
</body>
</html>