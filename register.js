if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).catch(() => {
    window.dispatchEvent(new Event('tabinoki-cache-error'));
  });
}