function playAudio (audio) {
  var promise = audio.play();

  if (promise !== undefined) {
    promise.then(_ => {
      // Played well
    }).catch(error => {
      // error catched to avoid browser blocking audio
    });
  }
}

function playAudioTagId (id) {
  playAudio(document.getElementById(id));
}

export {
  playAudio,
  playAudioTagId
}