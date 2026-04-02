const SHORTS_SELECTORS = [
  'ytd-rich-shelf-renderer[is-shorts]',
  'ytd-reel-shelf-renderer',
  'ytd-video-renderer:has(a[href*="/shorts/"])',
  'ytd-grid-video-renderer:has(a[href*="/shorts/"])',
  'ytd-compact-video-renderer:has(a[href*="/shorts/"])',
  'ytd-rich-item-renderer:has(a[href*="/shorts/"])',
  'ytd-rich-section-renderer:has(span[title="Shorts"])',
  'ytd-guide-entry-renderer:has(a[title="Shorts"])',
  'ytd-mini-guide-entry-renderer:has(a[title="Shorts"])',
  'ytd-notification-renderer:has(a[href*="/shorts/"])',
  'yt-chip-cloud-chip-renderer:has(yt-formatted-string[title="Shorts"])',
  'tp-yt-paper-tab:has(.tab-content yt-formatted-string[title="Shorts"])',
  'yt-tab-shape[tab-title="Shorts"]',
]

const removeShorts = () => {
  for (const selector of SHORTS_SELECTORS) {
    document.querySelectorAll(selector).forEach((el) => {
      el.remove()
    })
  }
}

const redirectIfShortsPage = () => {
  if (window.location.pathname.startsWith('/shorts/')) {
    const videoId = window.location.pathname.split('/shorts/')[1]?.split('?')[0]
    if (videoId) {
      window.location.replace(`https://www.youtube.com/watch?v=${videoId}`)
    }
  }
}

redirectIfShortsPage()

const observer = new MutationObserver(() => {
  removeShorts()
  redirectIfShortsPage()
})

if (document.body) {
  observer.observe(document.body, { childList: true, subtree: true })
} else {
  document.addEventListener('DOMContentLoaded', () => {
    removeShorts()
    redirectIfShortsPage()
    observer.observe(document.body, { childList: true, subtree: true })
  })
}

document.addEventListener('yt-navigate-finish', () => {
  removeShorts()
  redirectIfShortsPage()
})
