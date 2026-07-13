
window.onload = function(){
	//Get the location from the user
	if(navigator.geolocation){
		navigator.geolocation.getCurrentPosition(handlePosition,handleError);

	}
	else{
		alert("Geolocation is not supported by this browser");

	}
}; 

function handlePosition(position) {
	let lat= position.coords.latitude;
	let long= position.coords.longitude;
  console.log ('Latitude: ${lat} , Longitude: ${long}');
			  

};


const handleError =(error) => {
	switch(error.code){
	case error.PERMISSION_DENIED:
		alert("User denied the request for Geolocation.");
		break;
	case error.POSITION_UNAVAILABLE:
		alert("Location information is unavailable.");
		break;
	case error.TIMEOUT:
		alert("The request to get users location timed out.");
		break;
	case error.UNKNOWN_ERROR:
		alert("The request to get users location timed out.");
		break;

	default:
		alert("An unknown error occured.");

	}
};

function checkLocation(latitude, longitude) {
  var latMin = -25.4123;
  var latMax = -25.3645;
  var lonMin = 28.2639;
  var lonMax = 28.3347;

  if (latitude >= latMin && latitude <= latMax && longitude >= lonMin && longitude <= lonMax) {
    sendAlert();
  }
}

function sendAlert() {
  if (Notification.permission === "granted") {
    notifyUser();
  } else if (Notification.permission !== "denied") {
    Notification.requestPermission().then(permission => {
      if (permission === "granted") {
        notifyUser();
      } else {
        showModal();
      }
    });
  } else {
    showModal();
  }
}

function notifyUser() {
  if(pH_tested<6.5 && pH_tested>8.5){
  new Notification("Warning", {
    body: "You are currently in Hammanskraal. Please be aware of waterborne diseases due to pH level out of the range.",
    
  });
}
else{
  new Notification("Goodnews", {
    body: "Water quality is excellent - drink up!",
    
  });
}
}
function showModal() {
  var modal = document.createElement("div");
  modal.innerHTML = `
    <div class="modal">
      <div class="modal-content">
        <span class="close-btn">&times;</span>
        <p>You are currently in Hammanskraal. Please be aware of waterborne diseases.</p>
      </div>
    </div>
    `;
  document.body.appendChild(modal);

  var closeBtn = modal.querySelector(".close-btn");
  closeBtn.onclick = function() {
    modal.style.display = "none";
  };
}

