// Small client script to call API endpoint example
(async function(){
  try {
    const res = await fetch('/api/data');
    if (res.ok) {
      const json = await res.json();
      console.log('API:', json);
    }
  } catch (e) {
    console.log('API fetch error', e);
  }
})();
