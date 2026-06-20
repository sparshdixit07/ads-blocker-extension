let segments = [];
let enabled = true;

chrome.storage.sync.get(["enabled"], (res) => {
  enabled = res.enabled !== false;
});

function getVideoId() {
  const url = new URL(window.location.href);
  return url.searchParams.get("v");
}

async function fetchSegments(videoId) {
  try {
    const res = await fetch(
      `https://sponsor.ajay.app/api/skipSegments?videoID=${videoId}&categories=["sponsor"]`
    );
    segments = await res.json();
  } catch (e) {
    console.error("Sponsor fetch failed");
  }
}

function startSkipping() {
  setInterval(() => {
    if (!enabled) return;

    const video = document.querySelector("video");
    if (!video) return;

    segments.forEach(seg => {
      const [start, end] = seg.segment;
      if (video.currentTime >= start && video.currentTime < end) {
        video.currentTime = end;
      }
    });
  }, 300);
}

function init() {
  const videoId = getVideoId();
  if (!videoId) return;

  fetchSegments(videoId);
  startSkipping();
}

setTimeout(init, 2000);