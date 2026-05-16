let presentations = [];

let mySchedule =
JSON.parse(localStorage.getItem("mySchedule")) || [];

Papa.parse("data/schedule.csv", {

    download: true,

    header: true,

    complete: function(results) {

        presentations = results.data;

        displayPresentations(presentations);
    }
});

function displayPresentations(data) {

    const container =
    document.getElementById("scheduleContainer");

    container.innerHTML = "";

    data.forEach((item, index) => {

        const card = document.createElement("div");

        card.className = "card";

        const isSaved =
        mySchedule.includes(index);

        card.innerHTML = `

            <h2>${item["Presentation Title"]}</h2>

            <p>
              <strong>Presenter:</strong>
              ${item.Presenter}
            </p>

            <p>
              <strong>Session Type:</strong>
              ${item["Session Type"]}
            </p>

            <p>
              <strong>Location:</strong>
              ${item.Location}
            </p>

            <p>
              <strong>Date:</strong>
              ${item.Date}
            </p>

            <p>
              <strong>Time:</strong>
              ${item.Time}
            </p>

            <div class="card-buttons">

                <button onclick="addToCalendar(${index})">

                    Add to Calendar

                </button>

                <span
                  class="star"
                  onclick="toggleFavorite(${index})"
                >

                    ${isSaved ? '⭐' : '☆'}

                </span>

            </div>
        `;

        container.appendChild(card);
    });
}

function toggleFavorite(index) {

    if (mySchedule.includes(index)) {

        mySchedule =
        mySchedule.filter(i => i !== index);

    } else {

        mySchedule.push(index);
    }

    localStorage.setItem(
      "mySchedule",
      JSON.stringify(mySchedule)
    );

    displayPresentations(presentations);
}

function showMySchedule() {

    const filtered =
    presentations.filter((_, index) =>

        mySchedule.includes(index)
    );

    displayPresentations(filtered);
}

function showAll() {

    displayPresentations(presentations);
}

function showNow() {

    const now = new Date();

    const filtered = presentations.filter(item => {

        const splitTime = item.Time.split("-");

        if (splitTime.length < 2) return false;

        const start =
        new Date(`${item.Date} ${splitTime[0].trim()}`);

        const end =
        new Date(`${item.Date} ${splitTime[1].trim()}`);

        return now >= start && now <= end;
    });

    displayPresentations(filtered);
}

function showNext() {

    const now = new Date();

    const filtered = presentations.filter(item => {

        const splitTime = item.Time.split("-");

        if (splitTime.length < 1) return false;

        const start =
        new Date(`${item.Date} ${splitTime[0].trim()}`);

        return start > now;
    });

    displayPresentations(filtered.slice(0, 10));
}

function addToCalendar(index) {

    const item = presentations[index];

    const splitTime = item.Time.split("-");

    const startDate =
    new Date(`${item.Date} ${splitTime[0].trim()}`);

    const endDate =
    new Date(`${item.Date} ${splitTime[1].trim()}`);

    const text =
    encodeURIComponent(item["Presentation Title"]);

    const location =
    encodeURIComponent(item.Location);

    const details =
    encodeURIComponent(
      `${item.Presenter} - ${item["Session Type"]}`
    );

    const start = startDate
      .toISOString()
      .replace(/-|:|\.\d+/g, "");

    const end = endDate
      .toISOString()
      .replace(/-|:|\.\d+/g, "");

    const url =
`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${start}/${end}&details=${details}&location=${location}`;

    window.open(url, "_blank");
}

document
.getElementById("searchBar")

.addEventListener("keyup", function() {

    const value =
    this.value.toLowerCase();

    const filtered =
    presentations.filter(item => {

        return (

            item.Presenter
            .toLowerCase()
            .includes(value)

            ||

            item["Presentation Title"]
            .toLowerCase()
            .includes(value)

            ||

            item["Session Type"]
            .toLowerCase()
            .includes(value)

            ||

            item.Location
            .toLowerCase()
            .includes(value)
        );
    });

    displayPresentations(filtered);
});