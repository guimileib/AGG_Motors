const CONFIG = {
    BASE_URL: window.location.origin.includes('localhost') 
        ? 'http://localhost/TrabalhoPPI/'
        : window.location.origin + '/',
    
    UPLOAD_URL: window.location.origin.includes('localhost')
        ? 'http://localhost/TrabalhoPPI/uploads/'
        : window.location.origin + '/uploads/',
    
    API_BASE: window.location.origin.includes('localhost')
        ? 'http://localhost/TrabalhoPPI/'
        : window.location.origin + '/'
};

function getImageUrl(filename) {
    if (!filename) return CONFIG.BASE_URL + 'img/default-car.jpg';
    if (filename.startsWith('http')) return filename;
    return CONFIG.UPLOAD_URL + filename;
}

function getApiUrl(endpoint) {
    return CONFIG.API_BASE + endpoint;
}
