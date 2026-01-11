window.onload = () => {
  'use strict';

  console.log("I'm so glad that it works");

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
             .register('./sw.js');
  }
}
