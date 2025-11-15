/*
 * Copyright (c) Microsoft Corporation. All rights reserved. Licensed under the MIT license.
 * See LICENSE in the project root for license information.
 */

/* global document, Office */

Office.onReady((info) => {
  if (info.host === Office.HostType.Outlook) {
    document.getElementById("sideload-msg").style.display = "none";
    document.getElementById("app-body").style.display = "flex";
    document.getElementById("joinMeeting").onclick = joinMeeting;
    document.getElementById("createMeeting").onclick = createMeeting;
  }
});

export async function joinMeeting() {
  /**
   * Handle joining a meeting
   */
  console.log("Join a Meeting clicked");
  // Add your join meeting logic here
}

export async function createMeeting() {
  /**
   * Handle creating a meeting
   */
  console.log("Create a Meeting clicked");
  // Add your create meeting logic here
}
