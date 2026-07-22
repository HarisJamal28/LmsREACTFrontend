export default function optimizeImage(
    url,
    width = 500,
    quality = 70
) {

    return `${url}?auto=format&fit=crop&w=${width}&q=${quality}`;

}