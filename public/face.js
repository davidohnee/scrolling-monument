let capture;
let capturewidth = 640;
let captureheight = 480;

let faceapi;
let detections = [];

let currentEmotion = "neutral";

const EVENT_NAME = "emotionChanged";

window.addEventListener("DOMContentLoaded", () => {});

function setup() {
  createCanvas(capturewidth, captureheight);
  // … camera + faceapi init only …
  capture = createCapture(VIDEO).position(0, 0).hide();
  faceapi = ml5.faceApi(capture, { withLandmarks: true, withExpressions: true }, faceReady);
}

function faceReady() {
  faceapi.detect(gotFaces);
}

function gotFaces(err, result) {
  if (err) {
    console.error(err);
    return;
  }
  detections = result;
  faceapi.detect(gotFaces);
}

const fireEmotionChanged = (oldEmotion, newEmotion) => {
  const event = new CustomEvent(EVENT_NAME, {
    detail: {
      oldEmotion,
      newEmotion,
    },
  });
  document.dispatchEvent(event);
};

function draw() {
  // fill("black");
  // stroke("magenta");
  // line(0, 0, width, height);
  // line(0, height, width, 0);
  // noStroke();
  //
  // image(capture, 0, 0, width, height);

  if (detections.length > 0) {
    for (i = 0; i < detections.length; i++) {
      const detection = detections[i];

      push();

      const newEmotion = Object.keys(detection.expressions).reduce((a, b) =>
        detection.expressions[a] > detection.expressions[b] ? a : b,
      );

      if (newEmotion != currentEmotion) {
        console.log(`emotion changed from ${currentEmotion} to ${newEmotion}`);
        fireEmotionChanged(currentEmotion, newEmotion);
        currentEmotion = newEmotion;
      }

      text(`You look ${currentEmotion}.`, 40, 30);
    }
  } else {
    fireEmotionChanged(currentEmotion, null);
    currentEmotion = null;
  }
  pop();
}
