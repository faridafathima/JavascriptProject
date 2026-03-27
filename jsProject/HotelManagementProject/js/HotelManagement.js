const roomTypes = ["Single", "Double", "Suite"];

let availableRooms = {
  Single: 5,
  Double: 3,
  Suite: 2
};

let bookings = [];

function displayRooms() {

  const container = document.getElementById("roomList");

  if (!container) return;

  container.innerHTML = "";

  for (const [type, count] of Object.entries(availableRooms)) {

    container.innerHTML += `
      <div>
        <p>${type} Room</p>
        <p>Available: ${count}</p>
        <button onclick="bookRoom('${type}')">Book</button>
      </div>
      <hr>
    `;

  }

}

displayRooms();

const createBookingId = (() => {

  let id = 0;

  return () => ++id;

})();

function bookRoom(roomType) {

  if (availableRooms[roomType] > 0) {

    availableRooms[roomType]--;

    const booking = {
      id: createBookingId(),
      roomType: roomType
    };

    bookings.push(booking);

    alert("Room booked successfully. Booking ID: " + booking.id);

    displayRooms();
    displayBookings();

  } else {

    alert("No rooms available");

  }

}


function displayBookings() {

  const container = document.getElementById("bookingList");

  if (!container) return;

  container.innerHTML = "";

  bookings.forEach(b => {

    container.innerHTML += `
      <p>Booking ID: ${b.id} | Room: ${b.roomType}</p>
    `;

  });

}

localStorage.setItem("bookings", JSON.stringify(bookings));

bookings = JSON.parse(localStorage.getItem("bookings")) || [];
displayBookings();