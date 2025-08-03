const data = [
  {
    id: 1,
    name: "Mateen",
    age: 21,
    course: "Frontend",
    city: "Mumbai",
    status: "Active",
    color: "info"
  },
  {
    id: 2,
    name: "Aamir",
    age: 22,
    course: "Backend",
    city: "Pune",
    status: "Inactive",
    color: "success"
  },
  {
    id: 3,
    name: "Sana",
    age: 23,
    course: "Full Stack",
    city: "Delhi",
    status: "Active",
    color: "danger"
  },
  {
    id: 4,
    name: "Zara",
    age: 20,
    course: "UI/UX",
    city: "Hyderabad",
    status: "Active",
    color: "dark"
  },
  {
    id: 5,
    name: "Ali",
    age: 24,
    course: "DevOps",
    city: "Chennai",
    status: "Inactive",
    color: "primary"
  },
  {
    id: 6,
    name: "Fatima",
    age: 25,
    course: "QA",
    city: "Kolkata",
    status: "Active",
    color: "warning"
  }
];


const cardRow = document.getElementById("cardRow");

data.forEach(person => {
  const col = document.createElement("div");
  col.className = "col-4 mb-4";

  col.innerHTML = `
    <div class="alert alert-${person.color}">
      <h5>${person.name} (${person.age})</h5>
      <p>Course: ${person.course}</p>
      <p>City: ${person.city}</p>
      <p>Status: ${person.status}</p>
    </div>
  `;

  cardRow.appendChild(col);
});



// const cardRow = document.getElementById("cardRow");

// for (let i = 0; i < data.length; i++) {
//   const person = data[i];
//   const col = document.createElement("div");
//   col.className = "col-4";

//   col.innerHTML = `
//     <div class="alert alert-${person.color}">
//       <h5>${person.name} (${person.age})</h5>
//       <p><strong>Course:</strong> ${person.course}</p>
//       <p><strong>City:</strong> ${person.city}</p>
//       <p><strong>Status:</strong> ${person.status}</p>
//     </div>
//   `;

//   cardRow.appendChild(col);
//   console.log(cardRow);
  
// }



