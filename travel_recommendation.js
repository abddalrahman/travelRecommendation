let allData = null;

fetch('./travel_recommendation_api.json')
  .then(response => {
    if (!response.ok) throw new Error('Operation failed');
    return response.json();
  })
  .then(data => {
    console.log(data);
    allData = data;
  })
  .catch(error => console.error('Error:', error));

const searchBtn = document.getElementById("search-btn");
const clearBtn = document.getElementById("clear-btn");
const searchInp = document.getElementById("search-inp");
const searchCon = document.getElementById("search-result-con");
const searchRes = searchCon.querySelector("div");

function fillSearchRes(dataToFill) {
  let innerContentData = ``;
  dataToFill.forEach((ele) => {
    innerContentData += `
      <div class="res-card">
        <div>
          <img src="${ele.imageUrl}" alt="${ele.name}"/>
        </div>
        <h4>${ele.name}</h4>
        <p>${ele.description.length > 80 ? ele.description.slice(0, 80) + '...' : ele.description}</p>
      </div>
    `;
  });
  searchRes.innerHTML = innerContentData;
  searchCon.classList.add("show");
}

function getSearchResult() {
  if (!allData) return;

  const text = searchInp.value.toLowerCase().trim();
  let results = [];

  if (text.length < 3) {
    searchCon.classList.remove("show");
    searchRes.innerHTML = '';
    return;
  }

  
  const allCities = allData.countries.flatMap(country => country.cities);

  if (text.includes("beach")) {
    results = allData.beaches;
  } else if (text.includes("temple")) {
    results = allData.temples;
  } else if (text.includes("country") || text.includes("countries")) {
    results = allCities;
  } else {
    const allPlaces = [...allData.beaches, ...allData.temples, ...allCities];
    results = allPlaces.filter(ele => 
      ele.name.toLowerCase().includes(text) || 
      ele.description.toLowerCase().includes(text)
    );
  }

  if (results.length > 0) {
    fillSearchRes(results);
  } else {
    searchRes.innerHTML = '<span class="no-res">No matching result</span>';
    searchCon.classList.add("show");
  }
}

function clearResults() {
  searchInp.value = '';
  searchRes.innerHTML = '';
  searchCon.classList.remove("show");
}

searchBtn.addEventListener("click", getSearchResult);
clearBtn.addEventListener("click", clearResults);
