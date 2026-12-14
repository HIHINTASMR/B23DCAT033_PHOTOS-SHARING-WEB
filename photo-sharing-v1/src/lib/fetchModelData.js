/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 */
function fetchModel(url) {
  return fetch(url, { credentials: "include" }).then(res => {
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
    }).then((data) => {
    const models = data;
    return models;
  });
}

export default fetchModel;
