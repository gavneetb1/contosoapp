/*
 * Copyright (c) Microsoft Corporation. All rights reserved. Licensed under the MIT license.
 * See LICENSE in the project root for license information.
 */

/* global document */

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  console.log("Contoso Meeting personal tab loaded");
  
  // Set the logo image source directly
  const logoImg = document.getElementById("logoImg");
  if (logoImg) {
    logoImg.src = "assets/icon-64.png";
  }
  
  const joinBtn = document.getElementById("joinMeeting");
  const createBtn = document.getElementById("createMeeting");
  
  if (joinBtn) joinBtn.onclick = joinMeeting;
  if (createBtn) createBtn.onclick = createMeeting;
});

function joinMeeting() {
  console.log("Join a Meeting clicked");
  // Add your join meeting logic here
  alert("Join a Meeting - Coming soon!");
}

function createMeeting() {
  console.log("Create a Meeting clicked");
  // Add your create meeting logic here
  alert("Create a Meeting - Coming soon!");
}
