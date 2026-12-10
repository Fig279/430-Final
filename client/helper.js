// show an error message in the banner
const handleError = (message) => {
  document.getElementById('errorMessage').textContent = message;
  document.getElementById('errorBanner').classList.remove('hidden');
};

// post json with fetch, then handle redirect, error and the optional handler
const sendPost = async (url, data, handler) => {
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    const result = await response.json();
    document.getElementById('errorBanner').classList.add('hidden');

    if(result.redirect) {
        window.location = result.redirect;
    }

    if(result.error) {
        handleError(result.error);
    }

    // run the optional handler passed in by the caller
    if(handler) {
        handler(result);
    }
};

// hide the error banner
const hideError = () => {
    document.getElementById('errorBanner').classList.add('hidden');
};

module.exports = {
    handleError,
    sendPost,
    hideError,
};
