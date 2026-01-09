
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");

  menuToggle.addEventListener("click", (event) => {
    event.stopPropagation(); // prevents bubbling up
    const icon = menuToggle.querySelector("i");

    sidebar.classList.toggle("active");
    document.body.classList.toggle("sidebar-open");

    if (sidebar.classList.contains("active")) {
      icon.classList.remove("bi-list");
      icon.classList.add("bi-x");
    } else {
      icon.classList.remove("bi-x");
      icon.classList.add("bi-list");
    }
  });

  // ❌ REMOVE or COMMENT any code like this (if present):
  // document.addEventListener("click", () => {
  //   sidebar.classList.remove("active");
  //   document.body.classList.remove("sidebar-open");
  // });

  // ✅ Prevent sidebar from closing when clicking inside it
  sidebar.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  // ✅ Prevent sidebar from closing when clicking toggle
  menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
  });



// faqs section

  const faqs = [
    {
      question: "Is it free?",
      answer: "Yes, all the challenges are completely free to use and practice.",
    },
    {
      question: "Can I use these projects in my portfolio?",
      answer:
        "Absolutely! You can include any completed challenge in your portfolio.",
    },
    {
      question: "Can I take the challenges as a beginner?",
      answer:
        "Yes, these challenges are beginner-friendly and help you learn by doing.",
    },
    {
      question: "How do I start?",
      answer: "Choose a challenge, download the resources, and begin building!",
    },
    {
      question: "How can I get help if I'm stuck on a challenge?",
      answer: "You can refer to community forums or tutorials for guidance.",
    },
    {
      question: "Can I use libraries/frameworks on these projects?",
      answer: "Yes, you're free to use any tools or frameworks you prefer.",
    },
    {
      question: "Am I guaranteed to get hired through the Hiring Platform?",
      answer:
        "No guarantees, but completing challenges improves your chances significantly.",
    },
  ];

  const faqSection = document.getElementById("faq-section");

  faqSection.innerHTML = `
    <div class="faq-section">
      <h2>FAQs</h2>
      ${faqs
        .map(
          (faq) => `
          <div class="faq">
            <div class="faq-question">
              <h6>${faq.question}</h6>
              <span class="toggle">+</span>
            </div>
            <div class="faq-answer" style="display: none;">
              <p>${faq.answer}</p>
            </div>
          </div>
        `
        )
        .join("")}
    </div>
  `;

  // ✅ Attach event listeners after content is rendered
  document.querySelectorAll(".faq-question").forEach((question) => {
    question.addEventListener("click", () => {
      const faq = question.parentElement;
      const toggle = question.querySelector(".toggle");
      const answer = faq.querySelector(".faq-answer");

      // Toggle display
      const isOpen = faq.classList.toggle("open");
      answer.style.display = isOpen ? "block" : "none";
      toggle.textContent = isOpen ? "−" : "+";
    });
  });



// testimonial portion section
 const testimonials = [
   {
     quote:
       "I highly recommend Frontend Mentor. Skip the search for project ideas and dive into ready-made challenges that help you level up as a developer.",
     img: "./img/home-avatar-kevin.webp",
     name: "Kevin Powell",
     title: "Web Developer & YouTuber",
   },
   {
     quote:
       "Frontend Mentor is a win-win. You can sharpen your skills building websites and add finished projects to your portfolio to help land a job!",
     img: "./img/home-avatar-jessica.webp",
     name: "Jessica Chan",
     title: "Web Developer & YouTuber",
   },
 ];

 const container = document.getElementById("testimonial-section");

 container.innerHTML = `
    <div class="py-5 px-3 rounded-4 testimonial-wrapper">
      <div class="container-xl d-flex flex-column flex-xl-row gap-4 testimonial-container">
        ${testimonials
          .map(
            (t) => `
          <div class="bg-white p-4 rounded d-flex flex-column align-items-center text-center flex-fill testimonial-card">
            <i class="bi bi-quote testimonial-icon"></i>
            <p class="fs-5 my-4 testimonial-text mx-auto text-center">${t.quote}</p>
            <div class="position-relative rounded-circle overflow-hidden shadow-inner testimonial-avatar">
              <img src="${t.img}" class="img-fluid rounded-circle w-100 h-100 object-fit-cover" alt="${t.name}">
            </div>
            <div class="mt-3 testimonial-user">
              <span class="fw-bold text-primary text-uppercase d-block testimonial-name" style="letter-spacing: 1px;">${t.name}</span>
              <span class="text-muted small testimonial-title">${t.title}</span>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;



  // 3rd portion js
   const featuredLogos = [
     {
       name: "CSS Tricks",
       img: "https://www.frontendmentor.io/_next/image?url=%2Fstatic%2Fimages%2Flogo-css-tricks.svg&w=640&q=75",
       link: "https://css-tricks.com/front-end-challenges/",
     },
     {
       name: "Stack Overflow",
       img: "https://www.frontendmentor.io/_next/image?url=%2Fstatic%2Fimages%2Flogo-stack-overflow.svg&w=640&q=75",
       link: "https://stackoverflow.blog/2021/04/30/podcast-334-a-curious-journey-from-personal-trainer-to-frontend-mentor/",
     },
     {
       name: "Product Hunt",
       img: "https://www.frontendmentor.io/_next/image?url=%2Fstatic%2Fimages%2Flogo-product-hunt.svg&w=640&q=75",
       link: "https://www.producthunt.com/products/frontend-mentor",
     },
   ];

   const section = document.getElementById("featured-section");

   section.innerHTML = `
    <div class="container-xl d-flex flex-column gap-5 align-items-center">
      <h2 class="fw-bold text-uppercase text-center fs-5 mt-5">As featured on...</h2>
      <div class="row gy-4 w-100 justify-content-center">
        ${featuredLogos
          .map(
            (logo) => `
          <div class="col-12 col-sm-6 col-md-4">
            <a href="${logo.link}" class="text-decoration-none" target="_blank" rel="noopener">
              <div class="logo-box">
                <img src="${logo.img}" alt="${logo.name}" />
              </div>
            </a>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;


  // slider js
  $(document).ready(function () {
    // Testimonials array
    const testimonials = [
      {
        text: "This platform provides everything developers need to improve their skills. The community is great, and the challenges keep me motivated, instill accountability through regular submissions, and allow me to build a professional portfolio by showcasing diverse projects.",
        img: "./img/home-avatar-alfie.webp",
        name: "Francesca",
        username: "@frrann",
      },
      {
        text: "This platform provides everything developers need to improve their skills. The community is great, and the challenges keep me motivated, instill accountability through regular submissions, and allow me to build a professional portfolio by showcasing diverse projects.",
        img: "./img/home-avatar-francesca.webp",
        name: "Francesca",
        username: "@frrann",
      },
      {
        text: "Frontend Mentor eliminated the hurdle of sourcing designs, letting me focus on development. Their professional projects, especially in the Pro subscription, challenge me to create complex, multi-page websites. With a supportive community and feedback from advanced programmers, my skills have been elevated to new heights.",
        img: "./img/home-avatar-hikmah.webp",
        name: "Francesca",
        username: "@frrann",
      },
      {
        text: "Frontend Mentor has helped tremendously. Working on the newbie challenges really helped me get better at building layouts. Also, it increased my JavaScript skills. Working with APIs, DOM manipulation, and so on greatly increased my knowledge. Would totally recommend it.",
        img: "https://i.pravatar.cc/50?img=11",
        name: "Francesca",
        username: "@frrann",
      },
      {
        text: "After completing a software bootcamp, Frontend Mentor let me build real-world projects, strengthening my developer skills. I wouldn’t be where I am today without it.",
        img: "https://i.pravatar.cc/50?img=11",
        name: "Francesca",
        username: "@frrann",
      },
      {
        text: "As a backend developer, I sought to improve my frontend skills. Frontend Mentor provided beautifully designed challenges, allowing me to progress from simple components to advanced responsive web pages. Enough can’t be said about the community members. Their feedback has been invaluable in my journey to becoming a better developer.",
        img: "https://i.pravatar.cc/50?img=11",
        name: "Francesca",
        username: "@frrann",
      },
      {
        text: "Frontend Mentor offers invaluable real-world web development challenges, sharpening my HTML, CSS, and JavaScript skills. The structured feedback, solutions, and vibrant community have significantly impacted my learning and growth. It’s both a skill-building platform and a community hub for web developers.",
        img: "https://i.pravatar.cc/50?img=11",
        name: "Francesca",
        username: "@frrann",
      },
      {
        text: "I began my frontend journey with Frontend Mentor’s newbie challenges and progressed to more complex projects. Some of the complex ones are now even in my portfolio! The supportive community and the dedication of the Frontend Mentor team are unmatched. I highly recommend it for newcomers and those keen on improving their skills.",
        img: "https://i.pravatar.cc/50?img=11",
        name: "Francesca",
        username: "@frrann",
      },
    ];

    // Inject testimonial cards dynamically
    const slider = document.querySelector(".little-community-slider");
    testimonials.forEach((testimonial) => {
      const card = document.createElement("div");
      card.className = "col little-community-slide";
      card.innerHTML = `
      <div class="little-community-card">
        <p class="little-community-text">${testimonial.text}</p>
        <div class="little-community-user">
          <img class="little-community-user-img" src="${testimonial.img}" alt="${testimonial.name}">
          <div>
            <h4>${testimonial.name}</h4>
            <p>${testimonial.username}</p>
          </div>
        </div>
      </div>
    `;
      slider.appendChild(card);
    });

    const $slider = $(".little-community-slider");
    const $prev = $(".little-community-prev");
    const $next = $(".little-community-next");

    // Initialize the slider
    $slider.slick({
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: false,
      infinite: false,
      responsive: [
        { breakpoint: 992, settings: { slidesToShow: 2 } },
        { breakpoint: 576, settings: { slidesToShow: 1 } },
      ],
    });

    // Initial state
    updateArrows(0);

    // After slide changes
    $slider.on("afterChange", function (event, slick, currentSlide) {
      updateArrows(currentSlide);
    });

    // Button click handlers
    $next.on("click", function () {
      $slider.slick("slickNext");
    });

    $prev.on("click", function () {
      $slider.slick("slickPrev");
    });

    // Update arrow button states
    function updateArrows(currentSlide) {
      const totalSlides = $(".little-community-slide").length;
      const slidesToShow = getSlidesToShow();

      const maxIndex = totalSlides - slidesToShow;

      if (currentSlide <= 0) {
        $prev.prop("disabled", true).removeClass("active");
      } else {
        $prev.prop("disabled", false).addClass("active");
      }

      if (currentSlide >= maxIndex) {
        $next.prop("disabled", true).removeClass("active");
      } else {
        $next.prop("disabled", false).addClass("active");
      }
    }

    // Determine how many slides are visible based on screen width
    function getSlidesToShow() {
      const width = $(window).width();
      if (width < 576) return 1;
      if (width < 992) return 2;
      return 3;
    }
  });


  // work portion js
document.addEventListener("DOMContentLoaded", () => {
  const accordionItems = document.querySelectorAll(".accordion-item");
  const images = document.querySelectorAll(".image-stack img");
  const buttons = document.querySelectorAll(".accordion-button");

  if (!accordionItems.length || !images.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const parentItem = btn.closest(".accordion-item");
      const step = parentItem.dataset.step;

      // Remove active class from all
      accordionItems.forEach((item) => item.classList.remove("active"));
      images.forEach((img) => img.classList.remove("active"));

      // Add active class immediately
      parentItem.classList.add("active");

      const activeImg = document.querySelector(
        `.image-stack img[data-step="${step}"]`
      );
      if (activeImg) activeImg.classList.add("active");
    });
  });
});