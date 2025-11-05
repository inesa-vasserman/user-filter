const URL = 'https://randomuser.me/api/?inc=location,name,picture&results=50';

let $result = document.querySelector('#searching-result');
let $searchingBar = document.querySelector('#selector-area');
let $root = document.querySelector('#root');
let $form;
let searchParam = '';
let countryFilter = '';

function getData(searchingWorld = '', country = '') {
  fetch(URL)
    .then(res => res.json())
    .then(data => {
      $result.innerHTML = '';

      data.results.forEach(person => {
        let fullName = `${person.name.first} ${person.name.last}`;
        let location = `${person.location.city}, ${person.location.country}`;

        if (searchingWorld && !fullName.toLowerCase().includes(searchingWorld.toLowerCase()) &&
            !location.toLowerCase().includes(searchingWorld.toLowerCase())) {
          return;
        }

        if (country && person.location.country !== country) {
          return;
        }

        let $personData = document.createElement('div');
        $personData.classList.add('person');

        let $personsImg = document.createElement('img');
        let $personsCard = document.createElement('div');
        $personsCard.classList.add('personsCard');

        let $mainName = document.createElement('h3');
        let $personsCountry = document.createElement('p');

        $mainName.textContent = fullName;
        $personsImg.src = person.picture.medium;
        $personsCountry.textContent = location;

        $personsCard.appendChild($personsImg);
        $personData.appendChild($mainName);
        $personData.appendChild($personsCountry);
        $personsCard.appendChild($personData);

        $result.appendChild($personsCard);
      });
    })
    .catch(err => console.log("Error message: " + err));
}

function filterCreator() {
  fetch(URL)
    .then(res => res.json())
    .then(data => {
      $form = document.createElement('form');

      let uniqueCountries = [...new Set(data.results.map(p => p.location.country))];

      uniqueCountries.forEach((countryName, index) => {
        let checkboxId = `country${index}`;

        let $checkBox = document.createElement('input');
        $checkBox.type = 'checkbox';
        $checkBox.name = 'countries';
        $checkBox.value = countryName;
        $checkBox.id = checkboxId;

        let $checkBoxLabel = document.createElement('label');
        $checkBoxLabel.htmlFor = checkboxId;
        $checkBoxLabel.textContent = countryName;

        $form.appendChild($checkBox);
        $form.appendChild($checkBoxLabel);
      });

$root.insertBefore($form, $result);

      $form.addEventListener('change', function(e) {
        if (e.target.name === 'countries') {
          countryFilter = e.target.checked ? e.target.value : '';
          getData(searchParam, countryFilter);
        }
      });
    })
    .catch(err => console.error('Error:', err));
}

$searchingBar.addEventListener('input', () => {
  searchParam = $searchingBar.value;
  getData(searchParam, countryFilter);
});

getData();
filterCreator();



