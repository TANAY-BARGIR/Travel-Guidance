// 1. SELECT THE LINKS
const homeLink = document.getElementById("home-link");
const aboutLink = document.getElementById("about-link");
const contactLink = document.getElementById("contact-link");

// 2. SELECT THE SECTIONS
const homeSection = document.getElementById("home");
const aboutSection = document.getElementById("about");
const contactSection = document.getElementById("contact");
const searchContainer = document.getElementById('search-container');
// 3. DEFINE A FUNCTION TO SHOW A SPECIFIC SECTION
function showSection(sectionToShow) {
  // 1. Hide all sections first
  // We add 'hidden-section' and remove 'active-section' from everything
  [homeSection, aboutSection, contactSection].forEach((section) => {
    section.classList.add("hidden-section");
    section.classList.remove("active-section");
  });


  sectionToShow.classList.remove("hidden-section");
  sectionToShow.classList.add("active-section");

  if (sectionToShow === homeSection) {
    searchContainer.style.display = "flex"; // Show on Home
  } else {
    searchContainer.style.display = "none"; // Hide on About/Contact
  }
}

// 4. ADD EVENT LISTENERS
homeLink.addEventListener("click", (event) => {
  event.preventDefault(); // Prevents page from jumping to top
  showSection(homeSection);
});

aboutLink.addEventListener("click", (event) => {
  event.preventDefault();
  showSection(aboutSection);
});

contactLink.addEventListener("click", (event) => {
  event.preventDefault();
  showSection(contactSection);
});

// ... (Your existing navigation code is above this) ...

// --- SEARCH FUNCTIONALITY ---

const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const resetBtn = document.getElementById("reset-btn");
const resultContainer = document.getElementById("result-container");

// 1. FETCH DATA AND SEARCH
function searchCondition() {
  const input = searchInput.value.toLowerCase();
  resultContainer.innerHTML = ""; // Clear previous results

  fetch("travel_recommendation_api.json")
    .then((response) => response.json())
    .then((data) => {
      // LOGIC: Check which keyword the user typed

      // A. BEACHES
      if (input.includes("beach")) {
        displayResults(data.beaches);
      }
      // B. TEMPLES
      else if (input.includes("temple")) {
        displayResults(data.temples);
      }
      // C. COUNTRIES (e.g., "Australia", "Japan", "Brazil")
      else {
        // Find if the input matches a country name
        const country = data.countries.find(
          (item) => item.name.toLowerCase() === input
        );

        if (country) {
          // If a country is found, display its CITIES
          displayResults(country.cities);
        } else if (input.includes("country")) {
          // Extra: If user just types "country", show all cities from all countries?
          // For now, let's alert them to be specific
          resultContainer.innerHTML =
            "<p style='color: white;'>Please enter a specific country name (e.g., Japan, Australia) or category (Beach, Temple).</p>";
        } else {
          resultContainer.innerHTML =
            "<p style='color: white;'>No results found.</p>";
        }
      }
    })
    .catch((error) => {
      console.error("Error:", error);
      resultContainer.innerHTML =
        "<p style='color: white;'>An error occurred while fetching data.</p>";
    });
}

// 2. HELPER FUNCTION TO DISPLAY CARDS
function displayResults(results) {
  results.forEach((item) => {
    // Create the card container
    const card = document.createElement("div");
    card.classList.add("result-card");

    // Note: The JSON uses placeholder image names.
    // We will fallback to a generic placeholder image if the file doesn't exist locally.
    const imageUrl = item.imageUrl.includes("enter_your_image")
      ? "https://placehold.co/600x400?text=Travel+Image"
      : item.imageUrl;

    // Build the HTML content
    card.innerHTML = `
            <img src="${imageUrl}" alt="${item.name}">
            <div class="result-card-body">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <a href="#" class="visit-btn">Visit</a>
            </div>
        `;

    // Append to the container
    resultContainer.appendChild(card);
  });
}

// 3. EVENT LISTENERS
searchBtn.addEventListener("click", searchCondition);

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  resultContainer.innerHTML = "";
});

const contactForm = document.querySelector('.contact-form-container form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        // A. Prevent the default page reload
        event.preventDefault();

        // B. (Optional) Check if fields are filled - though 'required' in HTML handles this mostly
        if (nameInput.value && emailInput.value && messageInput.value) {
            
            // C. Show the confirmation message
            alert('Thank you for contacting us!');
            
            // D. Clear the fields
            nameInput.value = '';
            emailInput.value = '';
            messageInput.value = '';
        } else {
            alert('Please fill in all fields.');
        }
    });
}
