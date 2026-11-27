var registrations = [];
var regCount = 101;

var eventDropdown = document.getElementById("selected-event");
var regForm = document.getElementById("registration-form");
var tableBody = document.getElementById("registrations-table-body");
var confirmBox = document.getElementById("registration-confirmation");


if (eventDropdown && typeof events !== "undefined") {
  for (var i = 0; i < events.length; i++) {
    var opt = document.createElement("option");
    opt.value = events[i].name;
    opt.text = events[i].name;
    eventDropdown.add(opt);
  }
}

if (regForm) {
  regForm.onsubmit = function (event) {
    event.preventDefault();

    var name = document.getElementById("full-name").value.trim();
    var email = document.getElementById("email").value.trim();
    var mobile = document.getElementById("mobile").value.trim();
    var gender = document.querySelector('input[name="gender"]:checked');
    var dept = document.getElementById("department").value;
    var year = document.getElementById("year-of-study").value;
    var chosenEvent = document.getElementById("selected-event").value;
    var interests = document.querySelectorAll('input[name="interests"]:checked');
    var comments = document.getElementById("comments").value.trim();

    
    document.getElementById("error-full-name").innerText = "";
    document.getElementById("error-email").innerText = "";
    document.getElementById("error-mobile").innerText = "";
    document.getElementById("error-gender").innerText = "";
    document.getElementById("error-department").innerText = "";
    document.getElementById("error-year").innerText = "";
    document.getElementById("error-event").innerText = "";
    document.getElementById("error-interests").innerText = "";

    var ok = true;

    if (name.length < 3) {
      document.getElementById("error-full-name").innerText = "Enter at least 3 letters";
      ok = false;
    }

    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      document.getElementById("error-email").innerText = "Enter a valid email";
      ok = false;
    }

    if (mobile.length !== 10 || isNaN(mobile)) {
      document.getElementById("error-mobile").innerText = "Enter 10 digit mobile number";
      ok = false;
    }

    if (!gender) {
      document.getElementById("error-gender").innerText = "Select gender";
      ok = false;
    }

    if (dept === "") {
      document.getElementById("error-department").innerText = "Select department";
      ok = false;
    }

    if (year === "") {
      document.getElementById("error-year").innerText = "Select year";
      ok = false;
    }

    if (chosenEvent === "") {
      document.getElementById("error-event").innerText = "Select an event";
      ok = false;
    }

    if (interests.length === 0) {
      document.getElementById("error-interests").innerText = "Pick at least one interest";
      ok = false;
    }

    if (!ok) {
      return;
    }

    var interestText = [];
    for (var j = 0; j < interests.length; j++) {
      interestText.push(interests[j].value);
    }

    var regId = "REG-" + regCount;
    regCount++;

    var item = {
      id: regId,
      name: name,
      email: email,
      mobile: mobile,
      gender: gender.value,
      dept: dept,
      year: year,
      event: chosenEvent,
      interests: interestText.join(", "),
      comments: comments,
      date: new Date().toLocaleDateString(),
      status: "Confirmed"
    };

    registrations.push(item);

    confirmBox.hidden = false;
    confirmBox.innerHTML =
      "<p><b>Registered!</b> ID: " + item.id + " | Name: " + item.name + " | Event: " + item.event + "</p>";

    regForm.reset();
    renderTable();
    if (typeof updateDashboard === "function") {
      updateDashboard();
    }
  };
}

function renderTable() {
  if (!tableBody) return;

  if (registrations.length === 0) {
    tableBody.innerHTML = "<tr><td colspan='7'>No registrations yet</td></tr>";
    return;
  }

  var html = "";
  for (var i = 0; i < registrations.length; i++) {
    var r = registrations[i];
    html += "<tr>";
    html += "<td>" + r.id + "</td>";
    html += "<td>" + r.name + "</td>";
    html += "<td>" + r.email + "</td>";
    html += "<td>" + r.event + "</td>";
    html += "<td>" + r.date + "</td>";
    html += "<td>" + r.status + "</td>";
    html += "<td>";
    html += "<button type='button' class='btn' onclick='viewRow(" + i + ")'>View</button> ";
    if (r.status === "Confirmed") {
      html += "<button type='button' class='btn' onclick='cancelRow(" + i + ")'>Cancel</button>";
    }
    html += "</td>";
    html += "</tr>";
  }
  tableBody.innerHTML = html;
}

function viewRow(index) {
  var r = registrations[index];
  if (!r) return;
  alert(
    "ID: " + r.id +
    "\nName: " + r.name +
    "\nEmail: " + r.email +
    "\nMobile: " + r.mobile +
    "\nDept: " + r.dept + " (" + r.year + ")" +
    "\nEvent: " + r.event +
    "\nInterests: " + r.interests +
    "\nStatus: " + r.status
  );
}

function cancelRow(index) {
  var r = registrations[index];
  if (!r) return;
  if (confirm("Cancel registration " + r.id + "?")) {
    r.status = "Cancelled";
    renderTable();
    if (typeof updateDashboard === "function") {
      updateDashboard();
    }
  }
}

renderTable();