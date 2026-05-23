export function initAnalytics() {

  sendEventToKinesis();
}

function sendEventToKinesis() {
  fetch("https://kinesis.ap-northeast-1.amazonaws.com", {
    method: "POST",
    body: JSON.stringify({
      event: "page_view",
      time: Date.now(),
    }),
  });
}